import { prisma } from "@/lib/prisma";

export async function getCustomerBookings(userId: string) {
  return prisma.booking.findMany({
    where: {
      customerId: userId,
    },
    include: {
      artist: {
        include: {
          user: true,
          category: true,
        },
      },
    },
    orderBy: {
      eventDate: "desc",
    },
  });
}

export async function getArtistBookings(userId: string) {
  const artist = await prisma.artist.findUnique({
    where: {
      userId,
    },
  });

  if (!artist) {
    return [];
  }

  return prisma.booking.findMany({
    where: {
      artistId: artist.id,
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
    orderBy: {
      eventDate: "desc",
    },
  });
}

export async function getCustomerBookingStats(userId: string) {
  const bookings = await prisma.booking.findMany({
    where: {
      customerId: userId,
    },
  });

  return {
    upcoming: bookings.filter(
      (b) => b.status === "ACCEPTED"
    ).length,

    completed: bookings.filter(
      (b) => b.status === "COMPLETED"
    ).length,

    cancelled: bookings.filter(
      (b) =>
        b.status === "CANCELLED" ||
        b.status === "REJECTED"
    ).length,

    totalAmount: bookings
      .filter((b) => b.status === "COMPLETED")
      .reduce((sum, b) => sum + b.amount, 0),
  };
}

export async function getArtistBookingStats(userId: string) {
  const artist = await prisma.artist.findUnique({
    where: {
      userId,
    },
  });

  if (!artist) {
    return {
      upcoming: 0,
      completed: 0,
      cancelled: 0,
      totalAmount: 0,
    };
  }

  const bookings = await prisma.booking.findMany({
    where: {
      artistId: artist.id,
    },
  });

  return {
    upcoming: bookings.filter(
      (b) => b.status === "ACCEPTED"
    ).length,

    completed: bookings.filter(
      (b) => b.status === "COMPLETED"
    ).length,

    cancelled: bookings.filter(
      (b) =>
        b.status === "CANCELLED" ||
        b.status === "REJECTED"
    ).length,

    totalAmount: bookings
      .filter((b) => b.status === "COMPLETED")
      .reduce((sum, b) => sum + b.amount, 0),
  };
}