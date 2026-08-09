"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CreditCard, Loader2 } from "lucide-react";

declare global {
  interface Window {
    Razorpay: any;
  }
}

interface Props {
  bookingId: string;
  amount: number;
}

export default function PayNowButton({
  bookingId,
  amount,
}: Props) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  async function loadRazorpayScript() {
  return new Promise<boolean>((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";

    script.onload = () => resolve(true);

    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });
}

  async function handlePayment() {
    try {
      setLoading(true);

      const loaded = await loadRazorpayScript();

        if (!loaded) {
          alert("Unable to load Razorpay Checkout.");

          setLoading(false);

          return;
        }

      const orderResponse = await fetch(
        "/api/payment/create-order",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            bookingId,
          }),
        }
      );

      const orderData = await orderResponse.json();

      if (!orderResponse.ok) {
        throw new Error(orderData.error);
      }

      const options = {
        key: orderData.key,

        amount: orderData.order.amount,

        currency: orderData.order.currency,

        name: "Kalakar.com",

        description: "Artist Booking Payment",

        order_id: orderData.order.id,

        handler: async function (response: any) {
          const verify = await fetch(
            "/api/payment/verify",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                bookingId,

                razorpay_order_id:
                  response.razorpay_order_id,

                razorpay_payment_id:
                  response.razorpay_payment_id,

                razorpay_signature:
                  response.razorpay_signature,
              }),
            }
          );

          const verifyResult = await verify.json();

          if (verify.ok && verifyResult.success) {
            router.push(
              `/payment/success?booking=${bookingId}`
            );
          } else {
            router.push(
              `/payment/failed?booking=${bookingId}`
            );
          }
        },

        prefill: {},

        theme: {
          color: "#4F46E5",
        },

        modal: {
          ondismiss: function () {
            setLoading(false);
          },
        },
      };

      const paymentObject = new window.Razorpay(
        options
      );

      paymentObject.open();

      paymentObject.on(
        "payment.failed",
        function () {
          router.push(
            `/payment/failed?booking=${bookingId}`
          );
        }
      );

    } catch (error) {
      console.error(error);

      alert("Unable to start payment.");

      setLoading(false);
    }
  }

  return (
    <button
      onClick={handlePayment}
      disabled={loading}
      className="flex w-full items-center justify-center gap-3 rounded-2xl bg-indigo-600 px-6 py-4 text-lg font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {loading ? (
        <>
          <Loader2
            className="animate-spin"
            size={22}
          />
          Processing...
        </>
      ) : (
        <>
          <CreditCard size={22} />
          Pay ₹{amount.toLocaleString("en-IN")}
        </>
      )}
    </button>
  );
}