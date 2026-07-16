import Link from "next/link";
import { CheckCircle2, CalendarCheck, Home, LayoutDashboard } from "lucide-react";

export default function PaymentSuccessPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-50 via-white to-green-100 px-4">
      <div className="w-full max-w-xl rounded-3xl bg-white p-10 shadow-2xl">

        <div className="flex justify-center">
          <div className="rounded-full bg-green-100 p-5">
            <CheckCircle2
              className="h-16 w-16 text-green-600"
            />
          </div>
        </div>

        <h1 className="mt-8 text-center text-4xl font-bold text-gray-900">
          Payment Successful
        </h1>

        <p className="mt-4 text-center text-gray-600">
          Thank you for your payment.
        </p>

        <p className="mt-2 text-center text-gray-600">
          Your booking has been confirmed successfully.
        </p>

        <div className="mt-10 rounded-2xl border border-green-100 bg-green-50 p-6">

          <div className="flex items-center gap-3">
            <CalendarCheck className="text-green-600" />
            <span className="font-medium">
              Artist booking confirmed
            </span>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <CheckCircle2 className="text-green-600" />
            <span>
              Payment verified securely
            </span>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <CheckCircle2 className="text-green-600" />
            <span>
              The artist will receive your booking request.
            </span>
          </div>

        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">

          <Link
            href="/dashboard"
            className="flex items-center justify-center gap-2 rounded-xl bg-black px-6 py-4 font-semibold text-white transition hover:bg-gray-800"
          >
            <LayoutDashboard size={20} />
            Dashboard
          </Link>

          <Link
            href="/"
            className="flex items-center justify-center gap-2 rounded-xl border px-6 py-4 font-semibold transition hover:bg-gray-100"
          >
            <Home size={20} />
            Home
          </Link>

        </div>

      </div>
    </div>
  );
}