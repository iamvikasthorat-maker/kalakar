import { prisma } from "@/lib/prisma";

export async function getArtistByUserId(userId: string) {
  return prisma.artist.findUnique({
    where: {
      userId,
    },
    include: {
      category: true,
      galleries: true,
      reviews: {
        include: {
          customer: true,
        },
      },
    },
  });
}

export async function getAllCategories() {
  return prisma.category.findMany({
    orderBy: {
      name: "asc",
    },
  });
}