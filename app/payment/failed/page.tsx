import Link from "next/link";
import { XCircle } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function PaymentFailedPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 flex items-center justify-center px-6 py-16">

        <div className="w-full max-w-2xl rounded-3xl bg-white shadow-2xl border p-10">

          <div className="flex justify-center">

            <div className="rounded-full bg-red-100 p-6">

              <XCircle
                className="text-red-600"
                size={80}
              />

            </div>

          </div>

          <h1 className="mt-8 text-center text-4xl font-bold">
            Payment Failed
          </h1>

          <p className="mt-4 text-center text-gray-500 text-lg">
            Your payment could not be completed.
          </p>

          <div className="mt-10 rounded-2xl bg-red-50 border border-red-200 p-6">

            <h2 className="font-semibold text-lg">
              Possible Reasons
            </h2>

            <ul className="mt-4 space-y-3 text-gray-600">
              <li>• Payment was cancelled.</li>
              <li>• Insufficient balance.</li>
              <li>• Network interruption.</li>
              <li>• Bank declined the transaction.</li>
            </ul>

          </div>

          <div className="mt-10 flex flex-col gap-4 md:flex-row">

            <Link
              href="/dashboard"
              className="flex-1 rounded-xl bg-indigo-600 px-6 py-4 text-center font-semibold text-white hover:bg-indigo-700 transition"
            >
              Back to Dashboard
            </Link>

            <Link
              href="/artists"
              className="flex-1 rounded-xl border px-6 py-4 text-center font-semibold hover:bg-slate-50 transition"
            >
              Browse Artists
            </Link>

          </div>

        </div>

      </main>

      <Footer />
    </>
  );
}