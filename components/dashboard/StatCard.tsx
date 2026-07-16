"use client";

import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;

  color?:
    | "indigo"
    | "green"
    | "amber"
    | "red"
    | "blue"
    | "purple";

  change?: number;

  subtitle?: string;
}

const colors = {
  indigo: {
    bg: "bg-indigo-100",
    text: "text-indigo-600",
  },
  green: {
    bg: "bg-emerald-100",
    text: "text-emerald-600",
  },
  amber: {
    bg: "bg-amber-100",
    text: "text-amber-600",
  },
  red: {
    bg: "bg-red-100",
    text: "text-red-600",
  },
  blue: {
    bg: "bg-blue-100",
    text: "text-blue-600",
  },
  purple: {
    bg: "bg-purple-100",
    text: "text-purple-600",
  },
};

export default function StatCard({
  title,
  value,
  icon: Icon,
  color = "indigo",
  change,
  subtitle,
}: StatCardProps) {
  const theme = colors[color];

  return (
    <div className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h2 className="mt-2 text-4xl font-bold text-slate-900">
            {value}
          </h2>

          {subtitle && (
            <p className="mt-2 text-sm text-slate-500">
              {subtitle}
            </p>
          )}

          {change !== undefined && (
            <div
              className={`mt-4 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                change >= 0
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {change >= 0 ? (
                <TrendingUp className="h-3.5 w-3.5" />
              ) : (
                <TrendingDown className="h-3.5 w-3.5" />
              )}

              {Math.abs(change)}%
            </div>
          )}
        </div>

        <div
          className={`flex h-16 w-16 items-center justify-center rounded-2xl ${theme.bg}`}
        >
          <Icon className={`h-8 w-8 ${theme.text}`} />
        </div>
      </div>
    </div>
  );
}