"use client";

import Link from "next/link";
import {
  CalendarDays,
  CreditCard,
  IndianRupee,
  Search,
} from "lucide-react";

import CustomerDashboardHeader from "./CustomerDashboardHeader";
import CustomerDashboardWelcome from "./CustomerDashboardWelcome";
import StatCard from "./StatCard";
import QuickActionCard from "./QuickActionCard";
import UpcomingBooking from "./UpcomingBooking";

interface Props {
  userName: string;

  stats: {
    totalBookings: number;
    totalSpent: number;
    pendingPayments: number;
    upcomingBookings: number;
  };

  upcomingBooking: {
    eventName: string;
    eventType: string;
    eventDate: string;
    city: string;
    amount: number;

    artist: {
      stageName: string | null;

      user: {
        name: string | null;
      };

      category: {
        name: string;
      };
    };
  } | null;
}

export default function CustomerDashboard({
  userName,
  stats,
  upcomingBooking,
}: Props) {
  return (
    <div className="space-y-8">
      <CustomerDashboardHeader
        title="Customer Dashboard"
        subtitle="Manage your bookings and payments"
        userName={userName}
      />

      <CustomerDashboardWelcome
        name={userName}
        totalBookings={stats.totalBookings}
        totalSpent={stats.totalSpent}
      />

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Bookings"
          value={stats.totalBookings}
          icon={<CalendarDays className="h-8 w-8 text-indigo-600" />}
          color="indigo"
        />

        <StatCard
          title="Total Spent"
          value={`₹${stats.totalSpent.toLocaleString("en-IN")}`}
          icon={<IndianRupee className="h-8 w-8 text-emerald-600" />}
          color="green"
        />

        <StatCard
          title="Pending Payments"
          value={stats.pendingPayments}
          icon={<CreditCard className="h-8 w-8 text-amber-600" />}
          color="amber"
        />

        <StatCard
          title="Upcoming"
          value={stats.upcomingBookings}
          icon={<CalendarDays className="h-8 w-8 text-purple-600" />}
          color="purple"
        />
      </div>

      {/* Main Content */}
      <div className="grid gap-8 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <UpcomingBooking booking={upcomingBooking} />
        </div>

        <div className="space-y-5">
          <QuickActionCard
            title="Browse Artists"
            description="Find and book talented artists."
            href="/artists"
            icon={<Search className="h-7 w-7" />}
            color="indigo"
          />

          <QuickActionCard
            title="My Payments"
            description="View invoices and payment history."
            href="/customer/payments"
            icon={<CreditCard className="h-7 w-7" />}
            color="amber"
          />

          <QuickActionCard
            title="My Bookings"
            description="Track all your bookings."
            href="/customer/bookings"
            icon={<CalendarDays className="h-7 w-7" />}
            color="purple"
          />
        </div>
      </div>

      {/* Footer CTA */}
      <div className="rounded-3xl border border-indigo-100 bg-gradient-to-r from-indigo-600 to-violet-600 p-8 text-white">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold">
              Looking for another artist?
            </h2>

            <p className="mt-2 text-indigo-100">
              Explore singers, dancers, musicians, anchors,
              photographers and many more.
            </p>
          </div>

          <Link
            href="/artists"
            className="rounded-2xl bg-white px-6 py-3 text-center font-semibold text-indigo-700 transition hover:bg-slate-100"
          >
            Explore Artists
          </Link>
        </div>
      </div>
    </div>
  );
}