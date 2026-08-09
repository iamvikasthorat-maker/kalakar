import { prisma } from "@/lib/prisma";
import { syncCurrentUser } from "@/lib/services/user";

/* -------------------------------------------------------------------------- */
/*                          ARTIST PERFORMANCES                               */
/* -------------------------------------------------------------------------- */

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

/* -------------------------------------------------------------------------- */
/*                           PUBLIC PERFORMANCE FEED                          */
/* -------------------------------------------------------------------------- */

export async function getPublicPerformances() {
  const currentUser = await syncCurrentUser();

  return prisma.performance.findMany({
    where: {
      isActive: true,
    },

    include: {
      artist: {
        include: {
          user: true,

          category: true,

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
      },

      _count: {
        select: {
          likes: true,
          savedBy: true,
        },
      },

      likes: currentUser
        ? {
            where: {
              userId: currentUser.id,
            },

            select: {
              id: true,
            },
          }
        : false,

      savedBy: currentUser
        ? {
            where: {
              userId: currentUser.id,
            },

            select: {
              id: true,
            },
          }
        : false,
    },

    orderBy: [
      {
        featured: "desc",
      },
      {
        createdAt: "desc",
      },
    ],
  });
}