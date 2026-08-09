import { prisma } from "@/lib/prisma";

export async function getAllBookings() {
  return prisma.booking.findMany({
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
      createdAt: "desc",
    },
  });
}