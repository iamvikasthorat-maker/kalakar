import { prisma } from "@/lib/prisma";

export async function getUpcomingEvent(userId: string) {
  const artist = await prisma.artist.findUnique({
    where: {
      userId,
    },
  });

  if (!artist) {
    return null;
  }

  return prisma.booking.findFirst({
    where: {
      artistId: artist.id,
      status: "ACCEPTED",
      eventDate: {
        gte: new Date(),
      },
    },
    orderBy: {
      eventDate: "asc",
    },
    include: {
      customer: {
        select: {
          name: true,
        },
      },
    },
  });
}