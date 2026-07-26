import { prisma } from "@/lib/prisma";

export async function getArtistGallery(artistId: string) {
  return prisma.gallery.findMany({
    where: {
      artistId,
    },
    orderBy: [
      {
        isCover: "desc",
      },
      {
        displayOrder: "asc",
      },
      {
        createdAt: "desc",
      },
    ],
  });
}

export async function getArtistByClerkId(
  clerkId: string
) {
  return prisma.artist.findFirst({
    where: {
      user: {
        clerkId,
      },
    },
    include: {
      user: true,
    },
  });
}