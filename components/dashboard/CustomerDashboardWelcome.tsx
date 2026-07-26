"use client";

import Link from "next/link";
import {
  ArrowRight,
  CalendarPlus,
  CreditCard,
  Search,
  Sparkles,
} from "lucide-react";

interface Props {
  name: string;
  totalBookings: number;
  totalSpent: number;
}

export default function CustomerDashboardWelcome({
  name,
  totalBookings,
  totalSpent,
}: Props) {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 p-8 text-white shadow-xl">

      <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-24 left-20 h-72 w-72 rounded-full bg-white/5 blur-3xl" />

      <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

        {/* Left */}
        <div className="max-w-2xl">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm backdrop-blur">
            <Sparkles className="h-4 w-4" />
            Welcome Back
          </div>

          <h1 className="text-4xl font-bold leading-tight">
            Hello,
            <br />

            <span className="text-indigo-100">
              {name} 👋
            </span>

          </h1>

          <p className="mt-5 max-w-xl text-indigo-100">
            Manage your bookings, payments and discover
            talented artists for your upcoming events.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">

            <Link
              href="/artists"
              className="flex items-center gap-2 rounded-2xl bg-white px-6 py-3 font-semibold text-indigo-700 transition hover:scale-105"
            >
              <Search className="h-5 w-5" />
              Browse Artists
            </Link>

            <Link
              href="/customer/payments"
              className="flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3 font-semibold backdrop-blur transition hover:bg-white/20"
            >
              <CreditCard className="h-5 w-5" />
              Payments
            </Link>

          </div>

        </div>

        {/* Right */}
        <div className="w-full max-w-sm rounded-3xl bg-white/10 p-6 backdrop-blur-xl">

          <div className="rounded-2xl bg-white/10 p-5">

            <div className="flex items-center gap-3">

              <CalendarPlus className="h-10 w-10 rounded-xl bg-white/20 p-2" />

              <div>

                <p className="text-sm text-indigo-100">
                  Total Bookings
                </p>

                <h3 className="text-3xl font-bold">
                  {totalBookings}
                </h3>

              </div>

            </div>

          </div>

          <div className="mt-5 rounded-2xl bg-white/10 p-5">

            <div className="flex items-center gap-3">

              <CreditCard className="h-10 w-10 rounded-xl bg-white/20 p-2" />

              <div>

                <p className="text-sm text-indigo-100">
                  Total Spent
                </p>

                <h3 className="text-3xl font-bold">
                  ₹{totalSpent.toLocaleString("en-IN")}
                </h3>

              </div>

            </div>

          </div>

          <Link
            href="/bookings"
            className="mt-6 inline-flex items-center gap-2 font-semibold"
          >
            View My Bookings

            <ArrowRight className="h-4 w-4" />
          </Link>

        </div>

      </div>

    </section>
  );
}