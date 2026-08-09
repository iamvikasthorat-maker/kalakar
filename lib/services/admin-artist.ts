import { prisma } from "@/lib/prisma";

export async function getAllArtists() {
  return prisma.artist.findMany({
    include: {
      user: true,
      category: true,

      _count: {
        select: {
        bookings: true,
        reviews: true,
        galleries: true, 
        },
      },
    },

    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getAdminArtistStats() {
  const [
    totalArtists,
    verifiedArtists,
    featuredArtists,
    pendingArtists,
  ] = await Promise.all([
    prisma.artist.count(),

    prisma.artist.count({
      where: {
        verified: true,
      },
    }),

    prisma.artist.count({
      where: {
        featured: true,
      },
    }),

    prisma.artist.count({
      where: {
        verified: false,
      },
    }),
  ]);

  return {
    totalArtists,
    verifiedArtists,
    featuredArtists,
    pendingArtists,
  };
}

export async function updateArtistVerification(
  artistId: string,
  verified: boolean
) {
  return prisma.artist.update({
    where: {
      id: artistId,
    },

    data: {
      verified,
    },
  });
}

export async function updateArtistFeatured(
  artistId: string,
  featured: boolean
) {
  return prisma.artist.update({
    where: {
      id: artistId,
    },

    data: {
      featured,
    },
  });
}