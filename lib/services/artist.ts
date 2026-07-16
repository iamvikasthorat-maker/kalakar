import { prisma } from "@/lib/prisma";
import { ArtistProfile } from "@/types/artist";

export async function getCategories() {
  return prisma.category.findMany({
    orderBy: {
      name: "asc",
    },
  });
}

export async function getArtistByUserId(userId: string) {
  return prisma.artist.findUnique({
    where: {
      userId,
    },
    include: {
      category: true,
      galleries: true,
      reviews: true,
    },
  });
}

export async function saveArtistProfile(
  userId: string,
  data: ArtistProfile
) {
  return prisma.artist.upsert({
    where: {
      userId,
    },
    update: {
      ...data,
    },
    create: {
      userId,
      ...data,
    },
  });
}