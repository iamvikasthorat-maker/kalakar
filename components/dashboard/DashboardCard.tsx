import { ReactNode } from "react";
import clsx from "clsx";

interface DashboardCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: ReactNode;
  color?: "indigo" | "emerald" | "amber" | "rose";
}

const colors = {
  indigo: {
    bg: "bg-indigo-50",
    icon: "text-indigo-600",
  },
  emerald: {
    bg: "bg-emerald-50",
    icon: "text-emerald-600",
  },
  amber: {
    bg: "bg-amber-50",
    icon: "text-amber-600",
  },
  rose: {
    bg: "bg-rose-50",
    icon: "text-rose-600",
  },
};

export default function DashboardCard({
  title,
  value,
  subtitle,
  icon,
  color = "indigo",
}: DashboardCardProps) {
  const style = colors[color];

  return (
    <div
      className={clsx(
        "rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h3 className="mt-3 text-3xl font-bold text-slate-900">
            {value}
          </h3>

          {subtitle && (
            <p className="mt-2 text-sm text-slate-500">
              {subtitle}
            </p>
          )}
        </div>

        <div
          className={clsx(
            "rounded-2xl p-4",
            style.bg
          )}
        >
          <div className={style.icon}>
            {icon}
          </div>
        </div>
      </div>
    </div>
  );
}