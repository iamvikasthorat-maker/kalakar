import { prisma } from "@/lib/prisma";

/* -------------------------------------------------------------------------- */
/*                           GET AVAILABILITY                                 */
/* -------------------------------------------------------------------------- */

export async function getAvailability(artistId: string) {
  return prisma.availability.findMany({
    where: {
      artistId,
    },

    orderBy: {
      date: "asc",
    },
  });
}

/* -------------------------------------------------------------------------- */
/*                           SAVE AVAILABILITY                                */
/* -------------------------------------------------------------------------- */

export async function saveAvailability(
  artistId: string,
  date: Date,
  available: boolean,
  note?: string
) {
  return prisma.availability.upsert({
    where: {
      artistId_date: {
        artistId,
        date,
      },
    },

    update: {
      available,
      note,
    },

    create: {
      artistId,
      date,
      available,
      note,
    },
  });
}

/* -------------------------------------------------------------------------- */
/*                         DELETE AVAILABILITY                                */
/* -------------------------------------------------------------------------- */

export async function deleteAvailability(id: string) {
  return prisma.availability.delete({
    where: {
      id,
    },
  });
}