"use client";

import {
  Bell,
  Search,
  Sun,
  ChevronDown,
  Menu,
} from "lucide-react";

interface DashboardHeaderProps {
  title?: string;
  subtitle?: string;
}

export default function DashboardHeader({
  title = "Good Morning 👋",
  subtitle = "Welcome back to your artist dashboard.",
}: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur-xl">
      <div className="flex h-20 items-center justify-between px-8">
        {/* Left */}
        <div className="flex items-center gap-5">
          {/* Mobile Menu Button */}
          <button className="rounded-xl border border-slate-200 p-2 lg:hidden hover:bg-slate-100 transition">
            <Menu className="h-5 w-5" />
          </button>

          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {title}
            </h1>

            <p className="text-sm text-slate-500">
              {subtitle}
            </p>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="hidden md:flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 w-80 transition focus-within:border-indigo-500">
            <Search className="h-5 w-5 text-slate-400" />

            <input
              type="text"
              placeholder="Search bookings, customers..."
              className="w-full bg-transparent outline-none text-sm placeholder:text-slate-400"
            />
          </div>

          {/* Theme Button */}
          <button className="rounded-2xl border border-slate-200 bg-white p-3 transition hover:bg-slate-100">
            <Sun className="h-5 w-5 text-amber-500" />
          </button>

          {/* Notifications */}
          <button className="relative rounded-2xl border border-slate-200 bg-white p-3 transition hover:bg-slate-100">
            <Bell className="h-5 w-5 text-slate-700" />

            <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-red-500"></span>
          </button>

          {/* Profile */}
          <button className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2 transition hover:bg-slate-100">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 text-lg font-bold text-white">
              V
            </div>

            <div className="hidden text-left lg:block">
              <p className="text-sm font-semibold text-slate-900">
                Vikas Thorat
              </p>

              <p className="text-xs text-slate-500">
                Verified Artist
              </p>
            </div>

            <ChevronDown className="hidden h-4 w-4 text-slate-500 lg:block" />
          </button>
        </div>
      </div>
    </header>
  );
}