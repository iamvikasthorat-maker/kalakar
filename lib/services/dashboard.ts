import { prisma } from "@/lib/prisma";

export async function getDashboardStats(userId: string) {
  const artist = await prisma.artist.findUnique({
    where: {
      userId,
    },
    include: {
      bookings: true,
      reviews: true,
    },
  });

  if (!artist) {
    return {
      totalBookings: 0,
      pendingBookings: 0,
      completedBookings: 0,
      totalReviews: 0,
      averageRating: 0,
      profileCompletion: 0,
    };
  }

  const totalBookings = artist.bookings.length;

  const pendingBookings = artist.bookings.filter(
    (booking) => booking.status === "PENDING"
  ).length;

  const completedBookings = artist.bookings.filter(
    (booking) => booking.status === "COMPLETED"
  ).length;

  const totalReviews = artist.reviews.length;

  const averageRating =
    totalReviews > 0
      ? artist.reviews.reduce((sum, review) => sum + review.rating, 0) /
        totalReviews
      : 0;

  let completedFields = 0;
  const totalFields = 8;

  if (artist.stageName) completedFields++;
  if (artist.bio) completedFields++;
  if (artist.city) completedFields++;
  if (artist.state) completedFields++;
  if (artist.profileImage) completedFields++;
  if (artist.coverImage) completedFields++;
  if (artist.languages) completedFields++;
  if (artist.experience > 0) completedFields++;

  const profileCompletion = Math.round(
    (completedFields / totalFields) * 100
  );

  return {
    totalBookings,
    pendingBookings,
    completedBookings,
    totalReviews,
    averageRating: Number(averageRating.toFixed(1)),
    profileCompletion,
  };
}

export async function getRecentBookings(userId: string) {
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
    },
    orderBy: {
      createdAt: "desc",
    },
    take: 5,
  });
}

export async function getLatestReviews(userId: string) {
  const artist = await prisma.artist.findUnique({
    where: {
      userId,
    },
  });

  if (!artist) {
    return [];
  }

  return prisma.review.findMany({
    where: {
      artistId: artist.id,
    },
    include: {
      customer: true,
    },
    orderBy: {
      createdAt: "desc",
    },
    take: 5,
  });
}