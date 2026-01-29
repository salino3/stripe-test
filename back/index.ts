import dotenv from "dotenv";
dotenv.config();

import express, { Request, Response } from "express";
import cors from "cors";
import Stripe from "stripe";

// Inicializamos Stripe con la versión de la API recomendada
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);

const app = express();
app.use(cors());
app.use(express.json());

app.post("/create-payment-intent", async (req: Request, res: Response) => {
  const { amount } = req.body;

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount, // Asegúrate de que llegue un número (centavos)
      currency: "eur",
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error: any) {
    // En TS, el error puede no tener .message por defecto, por eso usamos :any o validamos
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5500;
app.listen(PORT, () =>
  console.log(`🚀 Servidor listo en http://localhost:${PORT}`),
);
