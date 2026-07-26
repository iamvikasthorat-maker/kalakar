import { prisma } from "@/lib/prisma";

export async function getCustomerPayments(customerId: string) {
  return prisma.booking.findMany({
    where: {
      customerId,
    },

    include: {
      artist: {
        include: {
          user: true,
          category: true,
        },
      },
    },

    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getArtistPayments(artistId: string) {
  return prisma.booking.findMany({
    where: {
      artistId,
    },

    include: {
      customer: true,
    },

    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getPaymentByBookingId(bookingId: string) {
  return prisma.booking.findUnique({
    where: {
      id: bookingId,
    },

    include: {
      artist: {
        include: {
          user: true,
          category: true,
        },
      },

      customer: true,
    },
  });
}

export async function getSuccessfulPayments(customerId: string) {
  return prisma.booking.findMany({
    where: {
      customerId,
      paymentStatus: "PAID",
    },

    orderBy: {
      paidAt: "desc",
    },
  });
}

export async function getFailedPayments(customerId: string) {
  return prisma.booking.findMany({
    where: {
      customerId,
      paymentStatus: "FAILED",
    },

    orderBy: {
      updatedAt: "desc",
    },
  });
}

export async function getPendingPayments(customerId: string) {
  return prisma.booking.findMany({
    where: {
      customerId,
      paymentStatus: "PENDING",
    },

    orderBy: {
      createdAt: "desc",
    },
  });
}