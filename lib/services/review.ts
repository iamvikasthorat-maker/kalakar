import { prisma } from "@/lib/prisma";

export async function getLatestReview(userId: string) {
  const artist = await prisma.artist.findUnique({
    where: {
      userId,
    },
  });

  if (!artist) {
    return null;
  }

  const review = await prisma.review.findFirst({
    where: {
      artistId: artist.id,
    },
    include: {
      customer: {
        select: {
          name: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  if (!review) {
    return null;
  }

  return {
    rating: review.rating,
    comment: review.comment,
    customer: {
      name: review.customer.name,
    },
  };
}