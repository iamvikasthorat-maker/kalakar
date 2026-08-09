import DashboardLayout from "@/components/dashboard/DashboardLayout";
import DashboardWelcome from "@/components/dashboard/DashboardWelcome";
import DashboardStats from "@/components/dashboard/DashboardStats";
import DashboardMotion from "@/components/dashboard/DashboardMotion";

import BookingsChart from "@/components/dashboard/BookingsChart";
import EarningsChart from "@/components/dashboard/EarningsChart";

import RecentBookings from "@/components/dashboard/RecentBookings";
import UpcomingEvent from "@/components/dashboard/UpcomingEvent";
import LatestReview from "@/components/dashboard/LatestReview";
import EarningsCard from "@/components/dashboard/EarningsCard";
import QuickActionCard from "@/components/dashboard/QuickActionCard";

import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

import {
  getDashboardStats,
  getMonthlyBookingAnalytics,
  getMonthlyEarningsAnalytics,
} from "@/lib/services/dashboard";

import { getRecentBookings } from "@/lib/services/booking";
import { getUpcomingEvent } from "@/lib/services/upcoming-event";
import { getLatestReview } from "@/lib/services/review";
import { getEarnings } from "@/lib/services/earnings";

import {
  Calendar,
  Image,
  IndianRupee,
  Star,
  User,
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

  const [
    stats,
    recentBookings,
    upcomingEvent,
    latestReview,
    earnings,
    bookingAnalytics,
    earningsAnalytics,
  ] = await Promise.all([
    getDashboardStats(user.id),
    getRecentBookings(user.id),
    getUpcomingEvent(user.id),
    getLatestReview(user.id),
    getEarnings(user.id),
    getMonthlyBookingAnalytics(user.id),
    getMonthlyEarningsAnalytics(user.id),
  ]);

  return (
    <DashboardLayout
      title="Artist Dashboard"
      subtitle="Manage your bookings, earnings and profile."
    >
      <DashboardMotion>
        <div className="space-y-8">

          <DashboardWelcome
            name={user.name ?? "Artist"}
            profileCompletion={stats.profileCompletion}
            verified={true}
            bookingGrowth={28}
            newFollowers={132}
          />

          <DashboardStats
            totalBookings={stats.totalBookings}
            todayBookings={stats.todayBookings}
            pendingBookings={stats.pendingBookings}
            completedBookings={stats.completedBookings}
            monthlyRevenue={stats.monthlyRevenue}
            averageRating={stats.averageRating}
            totalReviews={stats.totalReviews}
            profileCompletion={stats.profileCompletion}
            />
            
                    {/* Analytics */}
          <section className="grid gap-6 xl:grid-cols-2">
            <BookingsChart data={bookingAnalytics} />

            <EarningsChart data={earningsAnalytics} />
          </section>

          {/* Quick Actions */}
          <section>
            <div className="mb-5">
              <h2 className="text-2xl font-bold text-slate-900">
                Quick Actions
              </h2>

              <p className="mt-1 text-slate-500">
                Frequently used shortcuts for managing your artist account.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              <QuickActionCard
                title="Edit Profile"
                description="Update your artist information."
                href="/artist/profile"
                icon={<User size={26} />}
                color="indigo"
              />

              <QuickActionCard
                title="Gallery"
                description="Upload photos and videos."
                href="/artist/gallery"
                icon={<Image size={26} />}
                color="purple"
              />

              <QuickActionCard
                title="Bookings"
                description="Manage booking requests."
                href="/artist/bookings"
                icon={<Calendar size={26} />}
                color="emerald"
              />

              <QuickActionCard
                title="Calendar"
                description="View your event schedule."
                href="/artist/calendar"
                icon={<Calendar size={26} />}
                color="blue"
              />

              <QuickActionCard
                title="Earnings"
                description="Track your income."
                href="/artist/earnings"
                icon={<IndianRupee size={26} />}
                color="amber"
              />

              <QuickActionCard
                title="Reviews"
                description="See customer feedback."
                href="/artist/reviews"
                icon={<Star size={26} />}
                color="red"
              />
            </div>
          </section>
                    {/* Main Dashboard */}
          <section className="grid gap-6 lg:grid-cols-3">
            {/* Left Column */}
            <div className="lg:col-span-2">
              <RecentBookings bookings={recentBookings} />
            </div>

            {/* Right Column */}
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
      </DashboardMotion>
    </DashboardLayout>
  );
}