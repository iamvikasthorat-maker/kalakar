import DashboardLayout from "@/components/dashboard/DashboardLayout";
import DashboardWelcome from "@/components/dashboard/DashboardWelcome";
import DashboardCard from "@/components/dashboard/DashboardCard";

import RecentBookings from "@/components/dashboard/RecentBookings";
import UpcomingEvent from "@/components/dashboard/UpcomingEvent";
import LatestReview from "@/components/dashboard/LatestReview";
import EarningsCard from "@/components/dashboard/EarningsCard";

import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

import { getDashboardStats } from "@/lib/services/dashboard";
import { getRecentBookings } from "@/lib/services/booking";
import { getUpcomingEvent } from "@/lib/services/upcoming-event";
import { getLatestReview } from "@/lib/services/review";
import { getEarnings } from "@/lib/services/earnings";

import {
  CalendarDays,
  IndianRupee,
  Star,
  Users,
} from "lucide-react";

export default async function ArtistDashboardPage() {
  const { userId } = await auth();

  if (!userId) {
    return null;
  }

  const user = await prisma.user.findUnique({
    where: {
      clerkId: userId,
    },
  });

  if (!user) {
    return null;
  }

  const stats = await getDashboardStats(user.id);
  const recentBookings = await getRecentBookings(user.id);
  const upcomingEvent = await getUpcomingEvent(user.id);
  const latestReview = await getLatestReview(user.id);
  const earnings = await getEarnings(user.id);

  return (
    <DashboardLayout
      title="Artist Dashboard"
      subtitle="Manage your bookings, earnings and profile."
    >
      <div className="space-y-8">
        {/* Welcome */}
        <DashboardWelcome
  name={user.name ?? "Artist"}
  profileCompletion={stats.profileCompletion}
  verified={true}
  bookingGrowth={28}
  newFollowers={132}
/>

        {/* Statistics */}
        <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          <DashboardCard
            title="Total Bookings"
            value={stats.totalBookings}
            subtitle="All Bookings"
            icon={<CalendarDays size={28} />}
            color="indigo"
          />

          <DashboardCard
            title="Completed Bookings"
            value={stats.completedBookings}
            subtitle={`${stats.pendingBookings} Pending`}
            icon={<IndianRupee size={28} />}
            color="emerald"
          />

          <DashboardCard
            title="Average Rating"
            value={stats.averageRating}
            subtitle={`${stats.totalReviews} Reviews`}
            icon={<Star size={28} />}
            color="amber"
          />

          <DashboardCard
            title="Profile Completion"
            value={`${stats.profileCompletion}%`}
            subtitle="Profile Status"
            icon={<Users size={28} />}
            color="rose"
          />
        </section>

        {/* Main Dashboard */}
        <section className="grid gap-6 lg:grid-cols-3">
          {/* Left */}
          <div className="lg:col-span-2">
            <RecentBookings bookings={recentBookings} />
          </div>

          {/* Right */}
          <div className="space-y-6">
            <EarningsCard
              totalEarnings={earnings.totalEarnings}
              monthlyEarnings={earnings.monthlyEarnings}
              averageBookingValue={earnings.averageBookingValue}
            />

            <UpcomingEvent booking={upcomingEvent} />

            <LatestReview review={latestReview} />
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}