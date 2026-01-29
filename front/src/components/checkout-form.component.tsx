import React, { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

export const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [processing, setProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Verified that Stripe and Elements have loaded
    if (!stripe || !elements) return;

    setProcessing(true);

    try {
      // 1. Call to your local server (Node.js) to create the payment attempt
      const response = await fetch(
        `${import.meta.env.VITE_APP_BASE_URL}${import.meta.env.VITE_APP_API_URL_PAYMENT}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ amount: 2000 }), // 20.00€
        },
      );

      const { clientSecret } = await response.json();

      // 2. Confirm the payment on Stripe's servers
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement)!,
          billing_details: {
            name: name,
            email: email,
          },
        },
      });

      if (result.error) {
        // Example: Card declined, incorrect CVV, etc.
        alert(`Error: ${result.error.message}`);
      } else {
        // The payment was processed successfully
        if (result.paymentIntent.status === "succeeded") {
          alert(
            "Payment successful! The (simulated) money has arrived in your account.",
          );
        }
      }
    } catch (err) {
      console.error(err);
      alert("There was an error connecting to the server.");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 bg-white shadow-lg rounded-lg max-w-md w-full border"
    >
      <h2 className="text-xl font-bold mb-4 text-gray-800">
        Complete Purchase
      </h2>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Full name
        </label>
        <input
          type="text"
          className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500 outline-none"
          onChange={(e) => setName(e.target.value)}
          placeholder="Juan Pérez"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          type="email"
          className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500 outline-none"
          onChange={(e) => setEmail(e.target.value)}
          placeholder="juan@email.com"
          required
        />
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Card data
        </label>
        {/* Este es el iframe de Stripe */}
        <div className="p-3 border rounded bg-gray-50 border-gray-300">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: "16px",
                  color: "#424770",
                  "::placeholder": { color: "#aab7c4" },
                },
                invalid: { color: "#9e2146" },
              },
            }}
          />
        </div>
      </div>

      <button
        disabled={!stripe || processing}
        className="w-full bg-indigo-600 text-white py-2 rounded-md font-semibold hover:bg-indigo-700 disabled:bg-gray-400 transition-colors"
      >
        {processing ? "Processing..." : "Pay 20.00€"}
      </button>
    </form>
  );
};
