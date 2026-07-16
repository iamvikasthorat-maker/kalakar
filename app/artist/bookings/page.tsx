import DashboardLayout from "@/components/dashboard/DashboardLayout";
import DashboardCard from "@/components/dashboard/DashboardCard";

import BookingTable from "@/components/booking/BookingTable";

import { auth } from "@clerk/nextjs/server";

import { prisma } from "@/lib/prisma";
import { syncCurrentUser } from "@/lib/services/user";
import { getArtistBookings } from "@/lib/services/booking";

import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  XCircle,
  ListChecks,
} from "lucide-react";

export default async function ArtistBookingsPage() {
  const { userId } = await auth();

  if (!userId) {
    return null;
  }

  const user = await syncCurrentUser();

  if (!user) {
    return null;
  }

  const artist = await prisma.artist.findUnique({
    where: {
      userId: user.id,
    },
  });

  if (!artist) {
    return (
      <DashboardLayout
        title="Booking Management"
        subtitle="Manage customer booking requests"
      >
        <div className="rounded-2xl border bg-white p-10 text-center shadow-sm">
          <h2 className="text-2xl font-bold">
            Artist Profile Not Found
          </h2>

          <p className="mt-3 text-gray-500">
            Please complete your artist profile first.
          </p>
        </div>
      </DashboardLayout>
    );
  }

  const bookings = await getArtistBookings(artist.id);

  const totalBookings = bookings.length;

  const pendingBookings = bookings.filter(
    (booking) => booking.status === "PENDING"
  ).length;

  const acceptedBookings = bookings.filter(
    (booking) => booking.status === "ACCEPTED"
  ).length;

  const completedBookings = bookings.filter(
    (booking) => booking.status === "COMPLETED"
  ).length;

  const rejectedBookings = bookings.filter(
    (booking) => booking.status === "REJECTED"
  ).length;

  return (
    <DashboardLayout
      title="Booking Management"
      subtitle="Manage customer booking requests"
    >
      <div className="space-y-8">

        {/* Statistics */}

        <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-5">

          <DashboardCard
            title="Total"
            value={totalBookings}
            subtitle="All bookings"
            icon={<ListChecks size={28} />}
            color="indigo"
          />

          <DashboardCard
            title="Pending"
            value={pendingBookings}
            subtitle="Waiting for response"
            icon={<Clock3 size={28} />}
            color="amber"
          />

          <DashboardCard
            title="Accepted"
            value={acceptedBookings}
            subtitle="Confirmed bookings"
            icon={<CheckCircle2 size={28} />}
            color="emerald"
          />

          <DashboardCard
            title="Completed"
            value={completedBookings}
            subtitle="Finished events"
            icon={<CalendarDays size={28} />}
            color="indigo"
          />

          <DashboardCard
            title="Rejected"
            value={rejectedBookings}
            subtitle="Declined bookings"
            icon={<XCircle size={28} />}
            color="rose"
          />

        </section>
                {/* Booking Management */}

        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

          {/* Header */}

          <div className="border-b border-gray-200 px-8 py-6">

            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">

              <div>

                <h2 className="text-2xl font-bold text-gray-900">
                  Customer Bookings
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Review, accept, reject and complete customer booking requests.
                </p>

              </div>

              <div className="rounded-xl bg-purple-50 px-4 py-2">

                <p className="text-sm font-medium text-purple-700">
                  {totalBookings} Total Booking{totalBookings !== 1 ? "s" : ""}
                </p>

              </div>

            </div>

          </div>

          {/* Booking Content */}

          <div className="p-6">

            {bookings.length === 0 ? (

              <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 py-20">

                <CalendarDays
                  className="mb-5 text-gray-300"
                  size={64}
                />

                <h3 className="text-2xl font-bold text-gray-900">
                  No Booking Requests Yet
                </h3>

                <p className="mt-3 max-w-md text-center text-gray-500">
                  Once customers start booking your services,
                  all booking requests will appear here.
                </p>

              </div>

            ) : (

              <BookingTable
                bookings={bookings}
              />

            )}

          </div>

        </section>
              </div>
    </DashboardLayout>
  );
}