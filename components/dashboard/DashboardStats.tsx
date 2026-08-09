"use client";

import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  IndianRupee,
  Star,
  ClipboardList,
} from "lucide-react";

import StatCard from "./StatCard";

interface DashboardStatsProps {
  totalBookings: number;
  todayBookings: number;
  pendingBookings: number;
  completedBookings: number;
  monthlyRevenue: number;
  averageRating: number;
  totalReviews: number;
  profileCompletion: number;
}

export default function DashboardStats({
  totalBookings,
  todayBookings,
  pendingBookings,
  completedBookings,
  monthlyRevenue,
  averageRating,
  totalReviews,
  profileCompletion,
}: DashboardStatsProps) {
  return (
    <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        title="Today's Bookings"
        value={todayBookings}
        icon={<CalendarDays size={22} />}
        color="blue"
      />

      <StatCard
        title="Pending Bookings"
        value={pendingBookings}
        icon={<Clock3 size={22} />}
        color="amber"
      />

      <StatCard
        title="Completed"
        value={completedBookings}
        icon={<CheckCircle2 size={22} />}
        color="green"
      />

      <StatCard
        title="Total Bookings"
        value={totalBookings}
        icon={<ClipboardList size={22} />}
        color="indigo"
      />

      <StatCard
        title="Monthly Revenue"
        value={`₹${monthlyRevenue.toLocaleString("en-IN")}`}
        icon={<IndianRupee size={22} />}
        color="green"
      />

      <StatCard
        title="Average Rating"
        value={averageRating.toFixed(1)}
        icon={<Star size={22} />}
        color="amber"
      />

      <StatCard
        title="Reviews"
        value={totalReviews}
        icon={<Star size={22} />}
        color="purple"
      />

      <StatCard
        title="Profile Completion"
        value={`${profileCompletion}%`}
        icon={<CheckCircle2 size={22} />}
        color="red"
      />
    </section>
  );
}