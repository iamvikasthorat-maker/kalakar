import {
  IndianRupee,
  TrendingUp,
  Wallet,
  CreditCard,
} from "lucide-react";

interface Props {
  totalEarnings: number;
  monthlyEarnings: number;
  averageBookingValue: number;
}

export default function EarningsCard({
  totalEarnings,
  monthlyEarnings,
  averageBookingValue,
}: Props) {
  return (
    <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 text-white shadow-xl">
      {/* Decorative Glow */}
      <div className="absolute" />

      <div className="relative p-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-indigo-100">
              Earnings Overview
            </p>

            <h3 className="mt-1 text-xl font-bold">
              Financial Summary
            </h3>
          </div>

          <div className="rounded-2xl bg-white/15 p-3 backdrop-blur">
            <TrendingUp className="h-6 w-6" />
          </div>
        </div>

        {/* Monthly Earnings */}
        <div className="mt-8">
          <p className="text-sm uppercase tracking-wide text-indigo-200">
            This Month
          </p>

          <div className="mt-2 flex items-center gap-2">
            <IndianRupee className="h-9 w-9" />

            <h2 className="text-5xl font-bold">
              {monthlyEarnings.toLocaleString("en-IN")}
            </h2>
          </div>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-3 py-1 text-sm font-semibold text-emerald-100">
            <TrendingUp className="h-4 w-4" />
            Revenue updated automatically
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8 space-y-4">
          <div className="flex items-center justify-between rounded-2xl bg-white/10 p-4 backdrop-blur">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white/15 p-2">
                <Wallet className="h-5 w-5" />
              </div>

              <div>
                <p className="text-sm text-indigo-100">
                  Total Earnings
                </p>

                <p className="font-semibold">
                  ₹{totalEarnings.toLocaleString("en-IN")}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-white/10 p-4 backdrop-blur">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white/15 p-2">
                <CreditCard className="h-5 w-5" />
              </div>

              <div>
                <p className="text-sm text-indigo-100">
                  Average Booking
                </p>

                <p className="font-semibold">
                  ₹{averageBookingValue.toLocaleString("en-IN")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}