import { prisma } from "@/lib/prisma";

export async function getFeaturedArtists() {
  return prisma.artist.findMany({
    where: {
      featured: true,
    },
    include: {
      user: true,
      category: true,
    },
    orderBy: {
      rating: "desc",
    },
    take: 4,
  });
}