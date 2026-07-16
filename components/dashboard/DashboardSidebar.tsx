"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import clsx from "clsx";
import {
  LayoutDashboard,
  User,
  ImageIcon,
  CalendarDays,
  BookOpen,
  IndianRupee,
  Star,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    href: "/artist/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Profile",
    href: "/artist/profile",
    icon: User,
  },
  {
    title: "Gallery",
    href: "/artist/gallery",
    icon: ImageIcon,
  },
  {
    title: "Calendar",
    href: "/artist/calendar",
    icon: CalendarDays,
  },
  {
    title: "Bookings",
    href: "/artist/bookings",
    icon: BookOpen,
  },
  {
    title: "Earnings",
    href: "/artist/earnings",
    icon: IndianRupee,
  },
  {
    title: "Reviews",
    href: "/artist/reviews",
    icon: Star,
  },
  {
    title: "Settings",
    href: "/artist/settings",
    icon: Settings,
  },
];

export default function DashboardSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={clsx(
        "sticky top-0 flex h-screen flex-col border-r border-slate-800 bg-slate-950 text-white transition-all duration-300",
        collapsed ? "w-24" : "w-72"
      )}
    >
      {/* Logo */}
      <div className="border-b border-slate-800 p-6">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 shadow-lg">
                <Sparkles className="h-6 w-6 text-white" />
              </div>

              <div>
                <h1 className="text-xl font-bold tracking-tight">
                  Kalakar.com
                </h1>
                <p className="text-xs text-slate-400">
                  Artist Dashboard
                </p>
              </div>
            </div>
          )}

          {collapsed && (
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
          )}
        </div>

        {!collapsed && (
          <button
            onClick={() => setCollapsed(true)}
            className="mt-5 flex w-full items-center justify-center rounded-xl border border-slate-700 bg-slate-900 py-2 transition hover:border-indigo-500 hover:bg-slate-800"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}

        {collapsed && (
          <button
            onClick={() => setCollapsed(false)}
            className="mt-5 flex w-full items-center justify-center rounded-xl border border-slate-700 bg-slate-900 py-2 transition hover:border-indigo-500 hover:bg-slate-800"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 px-4 py-6">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.title}
              href={item.href}
              className={clsx(
                "group relative flex items-center rounded-2xl px-4 py-3 transition-all duration-200",
                active
                  ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg"
                  : "text-slate-400 hover:bg-slate-900 hover:text-white"
              )}
            >
              {active && (
                <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-white" />
              )}

              <Icon
                className={clsx(
                  "h-5 w-5",
                  active
                    ? "text-white"
                    : "group-hover:text-indigo-400"
                )}
              />

              {!collapsed && (
                <span className="ml-4 text-sm font-medium">
                  {item.title}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="border-t border-slate-800 p-4">
        <button
          className={clsx(
            "flex w-full items-center rounded-2xl px-4 py-3 text-slate-400 transition hover:bg-red-600 hover:text-white",
            collapsed && "justify-center"
          )}
        >
          <LogOut className="h-5 w-5" />

          {!collapsed && (
            <span className="ml-4 font-medium">
              Logout
            </span>
          )}
        </button>

        {!collapsed && (
          <div className="mt-6 rounded-2xl border border-indigo-500/20 bg-gradient-to-r from-indigo-500/10 to-violet-500/10 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              Profile Status
            </p>

            <h3 className="mt-2 font-semibold">
              Complete your profile
            </h3>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-700">
              <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500" />
            </div>

            <p className="mt-2 text-xs text-slate-400">
              75% completed
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}