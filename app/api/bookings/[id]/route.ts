import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

import { prisma } from "@/lib/prisma";
import {
  BookingStatus,
  NotificationType,
} from "@prisma/client";

import { syncCurrentUser } from "@/lib/services/user";
import { createNotification } from "@/lib/services/notification";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const user = await syncCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    const artist = await prisma.artist.findUnique({
      where: {
        userId: user.id,
      },
    });

    if (!artist) {
      return NextResponse.json(
        { error: "Artist not found" },
        { status: 404 }
      );
    }

    const { id } = await params;

    const { status } = await request.json();

    if (
      status !== BookingStatus.ACCEPTED &&
      status !== BookingStatus.REJECTED
    ) {
      return NextResponse.json(
        {
          error: "Invalid booking status",
        },
        {
          status: 400,
        }
      );
    }

    const booking = await prisma.booking.findUnique({
      where: {
        id,
      },
      include: {
        customer: true,
      },
    });

    if (!booking) {
      return NextResponse.json(
        {
          error: "Booking not found",
        },
        {
          status: 404,
        }
      );
    }

    if (booking.artistId !== artist.id) {
      return NextResponse.json(
        {
          error: "Forbidden",
        },
        {
          status: 403,
        }
      );
    }

    const finalStatus =
      status === BookingStatus.ACCEPTED
        ? BookingStatus.AWAITING_PAYMENT
        : BookingStatus.REJECTED;

    const updatedBooking = await prisma.booking.update({
      where: {
        id,
      },
      data: {
        status: finalStatus,
      },
    });

    if (status === BookingStatus.ACCEPTED) {
      await createNotification({
        userId: booking.customerId,
        bookingId: booking.id,
        type: NotificationType.BOOKING_ACCEPTED,
        title: "Booking Accepted 🎉",
        message:
          "Your booking has been accepted. Please complete your payment to confirm it.",
      });
    }

    if (status === BookingStatus.REJECTED) {
      await createNotification({
        userId: booking.customerId,
        bookingId: booking.id,
        type: NotificationType.BOOKING_REJECTED,
        title: "Booking Rejected",
        message:
          "Unfortunately, the artist declined your booking request.",
      });
    }

    return NextResponse.json({
      success: true,
      booking: updatedBooking,
    });

  } catch (error) {
    console.error("BOOKING_STATUS_ERROR", error);

    return NextResponse.json(
      {
        error: "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}