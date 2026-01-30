import { loadStripe, type StripeElementLocale } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { CheckoutForm } from "./components";
import "./App.scss";

// Loading Stripe cwith your public Vite key (.env)
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const options = {
  locale: "en" as StripeElementLocale,
  // appearance: {
  //   theme: "stripe", // Options: 'stripe', 'night', 'flat', 'none'
  //   variables: {
  //     colorPrimary: "#4f46e5", // Matches your indigo button
  //     colorBackground: "#f9f9f9",
  //     borderRadius: "4px",
  //   },
  // },
};

function App() {
  return (
    <div>
      {/* Elements is the provider. Without it, useStripe() and useElements()
within CheckoutForm will return 'null'.
      */}
      <Elements stripe={stripePromise} options={options}>
        <CheckoutForm />
      </Elements>
    </div>
  );
}

export default App;
