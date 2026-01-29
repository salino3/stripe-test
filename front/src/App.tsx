import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { CheckoutForm } from "./components";

// Loading Stripe cwith your public Vite key (.env)
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      {/* Elements is the provider. Without it, useStripe() and useElements()
within CheckoutForm will return 'null'.
      */}
      <Elements stripe={stripePromise}>
        <CheckoutForm />
      </Elements>
    </div>
  );
}

export default App;
