import { prisma } from "@/lib/prisma";

export async function getAllUsers() {
  return prisma.user.findMany({
    include: {
      artist: {
        include: {
          category: true,
        },
      },

      _count: {
        select: {
          bookings: true,
          reviews: true,
          notifications: true,
        },
      },
    },

    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getAdminUserStats() {
  const [
    totalUsers,
    customers,
    artists,
    admins,
    blockedUsers,
  ] = await Promise.all([
    prisma.user.count(),

    prisma.user.count({
      where: {
        role: "CUSTOMER",
      },
    }),

    prisma.user.count({
      where: {
        role: "ARTIST",
      },
    }),

    prisma.user.count({
      where: {
        role: "ADMIN",
      },
    }),

    prisma.user.count({
      where: {
        isBlocked: true,
      },
    }),
  ]);

  return {
    totalUsers,
    customers,
    artists,
    admins,
    blockedUsers,
  };
}