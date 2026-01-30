import React, { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

export const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [processing, setProcessing] = useState(false);
  const [cardError, setCardError] = useState<string | null>(null);
  const [isCardComplete, setIsCardComplete] = useState(false);

  // 1. Manage currency state (default to 'eur')
  const [currency] = useState("eur");

  const handleChange = (event: any) => {
    setCardError(event.error ? event.error.message : "");
    setIsCardComplete(event.complete);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    setProcessing(true);

    try {
      // 2. Send both amount and currency to the backend
      const response = await fetch(
        `${import.meta.env.VITE_APP_BASE_URL}${import.meta.env.VITE_APP_API_URL_PAYMENT}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            amount: 2000,
            currency: currency, // Sending the currency here
          }),
        },
      );

      const { clientSecret } = await response.json();
      const cardElement = elements.getElement(CardElement);

      if (!cardElement) return;

      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: {
            name: name,
            email: email,
          },
        },
      });

      if (result.error) {
        alert(`Error: ${result.error.message}`);
      } else {
        if (result.paymentIntent.status === "succeeded") {
          alert("Payment successful! Money received in test mode.");
        }
      }
    } catch (err) {
      console.error(err);
      alert("Error connecting to the server.");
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

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Card data
        </label>
        <div className="p-3 border rounded bg-gray-50 border-gray-300">
          <CardElement
            onChange={handleChange}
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
        {cardError && (
          <div className="text-red-500 text-xs mt-2">{cardError}</div>
        )}
      </div>

      <button
        disabled={!stripe || processing || !isCardComplete}
        className="w-full bg-indigo-600 text-white py-2 rounded-md font-semibold hover:bg-indigo-700 disabled:bg-gray-400 transition-colors"
      >
        {/* 3. Update UI to show the correct currency symbol */}
        {processing ? "Processing..." : `Pay 20.00 ${currency.toUpperCase()}`}
      </button>
    </form>
  );
};
