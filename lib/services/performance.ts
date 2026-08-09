import { prisma } from "@/lib/prisma";

export async function getArtistPerformances(
  artistId: string
) {
  return prisma.performance.findMany({
    where: {
      artistId,
      isActive: true,
    },

    orderBy: {
      createdAt: "desc",
    },
  });
}