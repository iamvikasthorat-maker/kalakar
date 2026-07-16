import { prisma } from "@/lib/prisma";

export async function getEarnings(userId: string) {
  const artist = await prisma.artist.findUnique({
    where: {
      userId,
    },
  });

  if (!artist) {
    return {
      totalEarnings: 0,
      monthlyEarnings: 0,
      completedBookings: 0,
      averageBookingValue: 0,
    };
  }

  const completedBookings = await prisma.booking.findMany({
    where: {
      artistId: artist.id,
      status: "COMPLETED",
    },
  });

  const totalEarnings = completedBookings.reduce(
    (sum, booking) => sum + booking.amount,
    0
  );

  const now = new Date();

  const monthlyBookings = completedBookings.filter((booking) => {
    const date = new Date(booking.eventDate);

    return (
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear()
    );
  });

  const monthlyEarnings = monthlyBookings.reduce(
    (sum, booking) => sum + booking.amount,
    0
  );

  const averageBookingValue =
    completedBookings.length > 0
      ? Math.round(totalEarnings / completedBookings.length)
      : 0;

  return {
    totalEarnings,
    monthlyEarnings,
    completedBookings: completedBookings.length,
    averageBookingValue,
  };
}