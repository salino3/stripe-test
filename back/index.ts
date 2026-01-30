import dotenv from "dotenv";
dotenv.config();

import express, { Request, Response } from "express";
import cors from "cors";
import Stripe from "stripe";

// Inicializamos Stripe con la versión de la API recomendada
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);

const app = express();
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

app.post("/create-payment-intent", async (req: Request, res: Response) => {
  const { amount, currency = "eur" } = req.body;

  console.log(`[Server]: Received payment request for amount: ${amount}`);

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount,
      currency: currency, // Now uses the variable
      // Recommended: add automatic_payment_methods for better compatibility
      automatic_payment_methods: { enabled: true },
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5500;
app.listen(PORT, () =>
  console.log(`🚀 Server running on port http://localhost:${PORT}`),
);
