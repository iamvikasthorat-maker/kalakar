import { prisma } from "@/lib/prisma";
import { BookingStatus, PaymentStatus } from "@prisma/client";

export interface CreateBookingInput {
  artistId: string;
  customerId: string;

  eventName: string;
  eventType: string;

  eventDate: Date;
  eventTime: string;

  city: string;
  address: string;

  amount: number;

  specialRequirements?: string;
}

export async function createBooking(data: CreateBookingInput) {
  return prisma.booking.create({
    data: {
      artistId: data.artistId,
      customerId: data.customerId,

      eventName: data.eventName,
      eventType: data.eventType,

      eventDate: data.eventDate,
      eventTime: data.eventTime,

      city: data.city,
      address: data.address,

      amount: data.amount,

      specialRequirements: data.specialRequirements,

      status: BookingStatus.PENDING,
      paymentStatus: PaymentStatus.PENDING,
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

export async function getCustomerBookings(customerId: string) {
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

export async function getArtistBookings(artistId: string) {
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

export async function updateBookingStatus(
  bookingId: string,
  status: BookingStatus
) {
  const booking = await prisma.booking.update({
    where: {
      id: bookingId,
    },

    data: {
    status:
    status === BookingStatus.ACCEPTED
      ? BookingStatus.AWAITING_PAYMENT
      : status,
    },

    include: {
      customer: true,
      artist: {
        include: {
          user: true,
        },
      },
    },
  });

  let title = "";
  let message = "";

  switch (status) {
    case BookingStatus.ACCEPTED:
      title = "Booking Accepted";
      message = `Your booking for "${booking.eventName}" has been accepted.`;
      break;

    case BookingStatus.REJECTED:
      title = "Booking Rejected";
      message = `Your booking for "${booking.eventName}" has been rejected.`;
      break;

    case BookingStatus.COMPLETED:
      title = "Booking Completed";
      message = `Your booking for "${booking.eventName}" has been completed.`;
      break;

    case BookingStatus.CANCELLED:
      title = "Booking Cancelled";
      message = `Your booking for "${booking.eventName}" has been cancelled.`;
      break;

    default:
      return booking;
  }

  await prisma.notification.create({
    data: {
      userId: booking.customerId,
      bookingId: booking.id,
      type:
        status === BookingStatus.ACCEPTED
          ? "BOOKING_ACCEPTED"
          : status === BookingStatus.REJECTED
          ? "BOOKING_REJECTED"
          : status === BookingStatus.COMPLETED
          ? "BOOKING_COMPLETED"
          : "GENERAL",
      title,
      message,
    },
  });

  return booking;
}

export async function cancelBooking(id: string) {
  return prisma.booking.update({
    where: {
      id,
    },

    data: {
      status: BookingStatus.CANCELLED,
    },
  });
}

export async function getBookingById(id: string) {
  return prisma.booking.findUnique({
    where: {
      id,
    },

    include: {
      artist: {
        include: {
          user: true,
          category: true,
        },
      },

      customer: true,

      review: true,
    },
  });
}
export async function getRecentBookings(artistId: string) {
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
    take: 5,
  });
}