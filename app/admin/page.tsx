import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { prisma } from "@/lib/prisma";
import { getAdminDashboardStats } from "@/lib/services/admin";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import DashboardMotion from "@/components/dashboard/DashboardMotion";
import DashboardStats from "@/components/dashboard/DashboardStats";

export default async function AdminPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const user = await prisma.user.findUnique({
    where: {
      clerkId: userId,
    },
  });

  if (!user || user.role !== "ADMIN") {
    redirect("/");
  }

  const stats = await getAdminDashboardStats();

  return (
    <DashboardLayout
      title="Admin Dashboard"
      subtitle="Manage the Kalakar platform"
    >
      <DashboardMotion>
        <div className="space-y-8">
          <DashboardStats
            totalBookings={stats.totalBookings}
            todayBookings={0}
            pendingBookings={stats.pendingBookings}
            completedBookings={stats.completedBookings}
            monthlyRevenue={stats.totalRevenue}
            averageRating={0}
            totalReviews={stats.totalReviews}
            profileCompletion={100}
          />
        </div>
      </DashboardMotion>
    </DashboardLayout>
  );
}