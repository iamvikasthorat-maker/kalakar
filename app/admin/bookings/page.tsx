import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { prisma } from "@/lib/prisma";

import AdminLayout from "@/components/admin/AdminLayout";
import AdminBookingStats from "@/components/admin/AdminBookingStats";
import BookingsTable from "@/components/admin/BookingsTable";

import { getAllBookings } from "@/lib/services/admin-booking";
import { getAdminBookingStats } from "@/lib/services/admin-dashboard";

export default async function AdminBookingsPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const admin = await prisma.user.findUnique({
    where: {
      clerkId: userId,
    },
  });

  if (!admin || admin.role !== "ADMIN") {
    redirect("/");
  }

  const [bookings, stats] = await Promise.all([
    getAllBookings(),
    getAdminBookingStats(),
  ]);

  return (
    <AdminLayout
  title="Booking Management"
  subtitle="View and manage all bookings across the platform."
>
        <div className="space-y-8">

        {/* Statistics */}
        <AdminBookingStats
          stats={stats}
        />

        {/* Search + Filters + Table */}
        <BookingsTable
          bookings={bookings}
        />

      </div>
    </AdminLayout>
  );
}