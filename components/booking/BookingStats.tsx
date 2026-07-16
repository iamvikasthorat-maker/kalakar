"use client";

import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  IndianRupee,
} from "lucide-react";

interface BookingStatsProps {
  upcoming: number;
  completed: number;
  cancelled: number;
  totalAmount: number;
  amountLabel?: string;
}

export default function BookingStats({
  upcoming,
  completed,
  cancelled,
  totalAmount,
  amountLabel = "Total Spent",
}: BookingStatsProps) {
  const stats = [
    {
      title: "Upcoming",
      value: upcoming,
      icon: CalendarDays,
      color: "text-indigo-600 bg-indigo-100",
    },
    {
      title: "Completed",
      value: completed,
      icon: CheckCircle2,
      color: "text-emerald-600 bg-emerald-100",
    },
    {
      title: "Cancelled",
      value: cancelled,
      icon: Clock3,
      color: "text-red-600 bg-red-100",
    },
    {
      title: amountLabel,
      value: `₹${totalAmount.toLocaleString()}`,
      icon: IndianRupee,
      color: "text-amber-600 bg-amber-100",
    },
  ];

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  {stat.title}
                </p>

                <h2 className="mt-2 text-3xl font-bold text-gray-900">
                  {stat.value}
                </h2>
              </div>

              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl ${stat.color}`}
              >
                <Icon className="h-7 w-7" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}