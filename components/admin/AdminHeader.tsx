"use client";

import { Bell, Search, UserCircle2 } from "lucide-react";

interface AdminHeaderProps {
  title?: string;
  subtitle?: string;
}

export default function AdminHeader({
  title,
  subtitle,
}: AdminHeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white">

      <div className="flex flex-col gap-5 px-8 py-6 lg:flex-row lg:items-center lg:justify-between">

        {/* Left */}

        <div>

          {title && (
  <h1 className="text-3xl font-bold text-slate-900">
    {title}
  </h1>
)}

          {subtitle && (
            <p className="mt-1 text-slate-500">
              {subtitle}
            </p>
          )}

        </div>

        {/* Right */}

        <div className="flex items-center gap-4">

          {/* Search */}

          <div className="relative hidden md:block">

            <Search
              size={18}
              className="absolute left-3 top-3 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search..."
              className="w-72 rounded-xl border border-slate-300 py-2.5 pl-10 pr-4 outline-none transition focus:border-indigo-500"
            />

          </div>

          {/* Notifications */}

          <button className="rounded-xl border border-slate-200 p-3 transition hover:bg-slate-100">
            <Bell size={20} />
          </button>

          {/* Profile */}

          <button className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 transition hover:bg-slate-100">

            <UserCircle2 size={28} />

            <div className="hidden text-left lg:block">

              <p className="text-sm font-semibold">
                Admin
              </p>

              <p className="text-xs text-slate-500">
                Kalakar
              </p>

            </div>

          </button>

        </div>

      </div>

    </header>
  );
}