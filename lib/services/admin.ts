import { prisma } from "@/lib/prisma";

export async function getAdminDashboardStats() {
  const [
    totalUsers,
    totalArtists,
    verifiedArtists,
    totalBookings,
    completedBookings,
    pendingBookings,
    totalReviews,
    totalCategories,
    revenue,
  ] = await Promise.all([
    prisma.user.count(),

    prisma.artist.count(),

    prisma.artist.count({
      where: {
        verified: true,
      },
    }),

    prisma.booking.count(),

    prisma.booking.count({
      where: {
        status: "COMPLETED",
      },
    }),

    prisma.booking.count({
      where: {
        status: {
          in: ["PENDING", "AWAITING_PAYMENT"],
        },
      },
    }),

    prisma.review.count(),

    prisma.category.count(),

    prisma.booking.aggregate({
      where: {
        paymentStatus: "PAID",
      },
      _sum: {
        paymentAmount: true,
      },
    }),
  ]);

  return {
    totalUsers,
    totalArtists,
    verifiedArtists,
    totalBookings,
    completedBookings,
    pendingBookings,
    totalReviews,
    totalCategories,
    totalRevenue: revenue._sum.paymentAmount ?? 0,
  };
}