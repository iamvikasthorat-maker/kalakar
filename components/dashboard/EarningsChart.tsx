"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

interface EarningsChartProps {
  data: {
    month: string;
    earnings: number;
  }[];
}

export default function EarningsChart({
  data,
}: EarningsChartProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900">
          Monthly Earnings
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Revenue received from successful payments.
        </p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="4 4" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip
                formatter={(value) => {
                const amount = Number(value ?? 0);

                return [
                `₹${amount.toLocaleString("en-IN")}`,
                    "Earnings",
                         ];
                     }}
            />

            <Area
              type="monotone"
              dataKey="earnings"
              stroke="#10B981"
              fill="#D1FAE5"
              strokeWidth={3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}