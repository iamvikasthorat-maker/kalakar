import { prisma } from "@/lib/prisma";
import { ArtistProfile } from "@/types/artist";
import { syncCurrentUser } from "@/lib/services/user";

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

/* -------------------------------------------------------------------------- */
/*                         PUBLIC ARTIST PROFILE                              */
/* -------------------------------------------------------------------------- */

export async function getArtistPublicProfile(
  artistId: string
) {
  const currentUser =
    await syncCurrentUser();

  return prisma.artist.findUnique({
    where: {
      id: artistId,
    },

    include: {
      user: {
        select: {
          id: true,
          name: true,
          imageUrl: true,
        },
      },

      category: true,

      galleries: {
        orderBy: {
          createdAt: "desc",
        },
      },

      reviews: {
        include: {
          customer: {
            select: {
              name: true,
              imageUrl: true,
            },
          },
        },

        orderBy: {
          createdAt: "desc",
        },
      },

      followers: currentUser
        ? {
            where: {
              userId: currentUser.id,
            },
            select: {
              id: true,
            },
          }
        : false,

      _count: {
        select: {
          followers: true,
        },
      },
    },
  });
}

/* -------------------------------------------------------------------------- */
/*                           SIMILAR ARTISTS                                  */
/* -------------------------------------------------------------------------- */

export async function getSimilarArtists(
  artistId: string,
  categoryId: string,
  city: string
) {
  return prisma.artist.findMany({
    where: {
      NOT: {
        id: artistId,
      },

      OR: [
        {
          categoryId,
        },
        {
          city,
        },
        {
          featured: true,
        },
      ],
    },

    include: {
      category: true,
      user: true,
    },

    take: 4,
  });
}

/* -------------------------------------------------------------------------- */
/*                    CURRENT AUTHENTICATED ARTIST                            */
/* -------------------------------------------------------------------------- */

export async function getCurrentArtist() {
  const user = await syncCurrentUser();

  if (!user) {
    return null;
  }

  const artist = await prisma.artist.findUnique({
    where: {
      userId: user.id,
    },
    include: {
      user: true,
      category: true,
    },
  });

  if (!artist) {
    return null;
  }

  return {
    user,
    artist,
  };
}

export async function requireArtist() {
  const result = await getCurrentArtist();

  if (!result) {
    throw new Error("Artist not found");
  }

  return result;
}