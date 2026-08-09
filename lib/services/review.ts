import { prisma } from "@/lib/prisma";

/* -------------------------------------------------------------------------- */
/*                           LATEST REVIEW (Dashboard)                         */
/* -------------------------------------------------------------------------- */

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

/* -------------------------------------------------------------------------- */
/*                           CREATE NEW REVIEW                                */
/* -------------------------------------------------------------------------- */

interface CreateReviewParams {
  bookingId: string;
  artistId: string;
  customerId: string;
  rating: number;
  comment?: string;
}

export async function createReview({
  bookingId,
  artistId,
  customerId,
  rating,
  comment,
}: CreateReviewParams) {
  const review = await prisma.review.create({
    data: {
      bookingId,
      artistId,
      customerId,
      rating,
      comment,
    },
  });

  const stats = await prisma.review.aggregate({
    where: {
      artistId,
    },
    _avg: {
      rating: true,
    },
    _count: {
      rating: true,
    },
  });

  await prisma.artist.update({
    where: {
      id: artistId,
    },
    data: {
      rating: stats._avg.rating ?? 0,
      totalReviews: stats._count.rating,
    },
  });

  /* ---------------------------------------------------------------------- */
  /*                    Notify artist about new review                      */
  /* ---------------------------------------------------------------------- */

  const booking = await prisma.booking.findUnique({
    where: {
      id: bookingId,
    },
    include: {
      artist: {
        include: {
          user: true,
        },
      },
      customer: {
        select: {
          name: true,
        },
      },
    },
  });

  if (booking) {
    await prisma.notification.create({
      data: {
        userId: booking.artist.userId,
        bookingId: booking.id,
        type: "GENERAL",
        title: "New Review Received",
        message: `${booking.customer.name ?? "A customer"} left you a ${rating}-star review.`,
      },
    });
  }

  return review;
}

/* -------------------------------------------------------------------------- */
/*                         GET ARTIST REVIEWS                                 */
/* -------------------------------------------------------------------------- */

export async function getArtistReviews(artistId: string) {
  return prisma.review.findMany({
    where: {
      artistId,
    },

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
  });
}