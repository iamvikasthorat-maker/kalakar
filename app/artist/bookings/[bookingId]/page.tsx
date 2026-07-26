import { notFound } from "next/navigation";
import { auth } from "@clerk/nextjs/server";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import BookingDetailsPage from "@/components/booking/BookingDetailsPage";

import { prisma } from "@/lib/prisma";
import { syncCurrentUser } from "@/lib/services/user";

interface Props {
  params: Promise<{
    bookingId: string;
  }>;
}

export default async function ArtistBookingDetailsPage({
  params,
}: Props) {
  const { userId } = await auth();

  if (!userId) {
    notFound();
  }

  const user = await syncCurrentUser();

  if (!user) {
    notFound();
  }

  const artist = await prisma.artist.findUnique({
    where: {
      userId: user.id,
    },
  });

  if (!artist) {
    notFound();
  }

  const { bookingId } = await params;

  const booking = await prisma.booking.findUnique({
    where: {
      id: bookingId,
    },

    include: {
      customer: true,

      artist: {
        include: {
          user: true,
          category: true,
        },
      },
    },
  });

  if (!booking || booking.artistId !== artist.id) {
    notFound();
  }

  return (
    <DashboardLayout
      title="Booking Details"
      subtitle="Manage this booking"
    >
      <BookingDetailsPage
        booking={booking}
        role="artist"
        />
    </DashboardLayout>
  );
}