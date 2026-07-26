import Link from "next/link";
import { XCircle, ArrowLeft } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import RetryPaymentButton from "@/components/payment/RetryPaymentButton";

interface PageProps {
  searchParams: Promise<{
    bookingId?: string;
  }>;
}

export default async function PaymentFailedPage({
  searchParams,
}: PageProps) {
  const { bookingId } = await searchParams;

  return (
    <>
      <Navbar />

      <main className="min-h-[calc(100vh-5rem)] bg-slate-50 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-xl rounded-3xl bg-white shadow-xl border border-slate-200 p-10 text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-red-100">
            <XCircle className="h-14 w-14 text-red-600" />
          </div>

          <h1 className="mt-6 text-3xl font-bold text-slate-900">
            Payment Failed
          </h1>

          <p className="mt-4 text-slate-600 leading-7">
            Your payment could not be completed. This can happen if the payment
            was cancelled, authentication failed, or there was a temporary
            network issue.
          </p>

          <div className="mt-8 flex flex-col items-center gap-4">
            {bookingId && (
              <RetryPaymentButton bookingId={bookingId} />
            )}

            <Link
              href="/customer/bookings"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              <ArrowLeft className="h-5 w-5" />
              Back to My Bookings
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}