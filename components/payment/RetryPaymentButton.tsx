"use client";

import { useState } from "react";
import { Loader2, RotateCcw } from "lucide-react";

declare global {
  interface Window {
    Razorpay: any;
  }
}

interface RetryPaymentButtonProps {
  bookingId: string;
}

export default function RetryPaymentButton({
  bookingId,
}: RetryPaymentButtonProps) {
  const [loading, setLoading] = useState(false);

  async function retryPayment() {
    try {
      setLoading(true);

      const response = await fetch("/api/payment/retry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bookingId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Unable to retry payment.");
        return;
      }

      const options = {
        key: data.key,
        amount: data.order.amount,
        currency: data.order.currency,
        order_id: data.order.id,
        name: "Kalakar.com",
        description: "Booking Payment",

        handler: async function (response: any) {
          const verify = await fetch("/api/payment/verify", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              bookingId,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            }),
          });

          const result = await verify.json();

          if (result.success) {
            window.location.href =
              `/payment/success?bookingId=${bookingId}`;
          } else {
            window.location.href =
              `/payment/failed?bookingId=${bookingId}`;
          }
        },

        modal: {
          ondismiss: async () => {
            await fetch("/api/payment/failure", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                bookingId,
              }),
            });
          },
        },

        prefill: {},

        theme: {
          color: "#0F766E",
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.open();
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={retryPayment}
      disabled={loading}
      className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700 disabled:opacity-60"
    >
      {loading ? (
        <>
          <Loader2 className="h-5 w-5 animate-spin" />
          Retrying...
        </>
      ) : (
        <>
          <RotateCcw className="h-5 w-5" />
          Retry Payment
        </>
      )}
    </button>
  );
}