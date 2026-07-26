"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ReactNode } from "react";

interface QuickActionCardProps {
  title: string;
  description: string;
  href: string;
  icon: ReactNode;

  color?:
    | "indigo"
    | "emerald"
    | "amber"
    | "blue"
    | "purple"
    | "red";
}

const colorMap = {
  indigo: {
    bg: "bg-indigo-100",
    text: "text-indigo-600",
    hover: "group-hover:bg-indigo-600 group-hover:text-white",
  },
  emerald: {
    bg: "bg-emerald-100",
    text: "text-emerald-600",
    hover: "group-hover:bg-emerald-600 group-hover:text-white",
  },
  amber: {
    bg: "bg-amber-100",
    text: "text-amber-600",
    hover: "group-hover:bg-amber-600 group-hover:text-white",
  },
  blue: {
    bg: "bg-blue-100",
    text: "text-blue-600",
    hover: "group-hover:bg-blue-600 group-hover:text-white",
  },
  purple: {
    bg: "bg-purple-100",
    text: "text-purple-600",
    hover: "group-hover:bg-purple-600 group-hover:text-white",
  },
  red: {
    bg: "bg-red-100",
    text: "text-red-600",
    hover: "group-hover:bg-red-600 group-hover:text-white",
  },
};

export default function QuickActionCard({
  title,
  description,
  href,
  icon,
  color = "indigo",
}: QuickActionCardProps) {
  const theme = colorMap[color];

  return (
    <Link
      href={href}
      className="group block rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="flex items-start justify-between gap-4">
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-all duration-300 ${theme.bg} ${theme.text} ${theme.hover}`}
        >
          {icon}
        </div>

        <ArrowRight className="h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-slate-700" />
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-bold text-slate-900">
          {title}
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          {description}
        </p>
      </div>
    </Link>
  );
}