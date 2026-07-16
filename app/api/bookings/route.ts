import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";

import { syncCurrentUser } from "@/lib/services/user";
import { createNotification } from "@/lib/services/notification";
import { NotificationType,BookingStatus } from "@prisma/client";

export async function POST(request: Request) {
  try {
    // Check logged-in user
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        {
          error: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    // Sync current user
    const user = await syncCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          error: "Unable to sync user",
        },
        {
          status: 401,
        }
      );
    }

    const body = await request.json();

    const {
      artistId,
      eventName,
      eventType,
      eventDate,
      eventTime,
      city,
      address,
      amount,
      guestCount,
      specialRequirements,
    } = body;

    // Validation
    if (
      !artistId ||
      !eventName ||
      !eventType ||
      !eventDate ||
      !eventTime ||
      !city ||
      !address ||
      !amount
    ) {
      return NextResponse.json(
        {
          error: "Missing required fields",
        },
        {
          status: 400,
        }
      );
    }

    // Verify artist exists
    const artist = await prisma.artist.findUnique({
      where: {
        id: artistId,
      },
      include: {
        user: true,
      },
    });

    if (!artist) {
      return NextResponse.json(
        {
          error: "Artist not found",
        },
        {
          status: 404,
        }
      );
    }

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        artistId,
        customerId: user.id,
        eventName,
        eventType,
        eventDate: new Date(eventDate),
        eventTime,
        city,
        address,
        amount: Number(amount),
        guestCount: guestCount ? Number(guestCount) : null,
        specialRequirements,
        status: BookingStatus.AWAITING_PAYMENT,
      },
    });

    // Notify artist
    await createNotification({
      userId: artist.userId,
      bookingId: booking.id,
      type: NotificationType.BOOKING_CREATED,
      title: "New Booking Request",
      message: `${user.name ?? "A customer"} requested a booking for "${eventName}".`,
    });

    return NextResponse.json(
      {
        success: true,
        booking,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error("BOOKING_CREATE_ERROR", error);

    return NextResponse.json(
      {
        error: "Something went wrong",
      },
      {
        status: 500,
      }
    );
  }
}