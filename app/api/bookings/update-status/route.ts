import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { BookingStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { updateBookingStatus } from "@/lib/services/booking";
import { syncCurrentUser } from "@/lib/services/user";

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const user = await syncCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          error: "User not found",
        },
        {
          status: 401,
        }
      );
    }

    const body = await request.json();

    const { bookingId, status } = body;

    if (!bookingId || !status) {
      return NextResponse.json(
        {
          success: false,
          error: "Booking ID and status are required.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      !Object.values(BookingStatus).includes(
        status as BookingStatus
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid booking status.",
        },
        {
          status: 400,
        }
      );
    }

    // Get artist profile for logged-in user
    const artist = await prisma.artist.findUnique({
      where: {
        userId: user.id,
      },
    });

    if (!artist) {
      return NextResponse.json(
        {
          success: false,
          error: "Artist profile not found.",
        },
        {
          status: 403,
        }
      );
    }

    // Verify booking belongs to this artist
    const booking = await prisma.booking.findUnique({
      where: {
        id: bookingId,
      },
    });

    if (!booking) {
      return NextResponse.json(
        {
          success: false,
          error: "Booking not found.",
        },
        {
          status: 404,
        }
      );
    }

    if (booking.artistId !== artist.id) {
      return NextResponse.json(
        {
          success: false,
          error: "You are not allowed to update this booking.",
        },
        {
          status: 403,
        }
      );
    }

    // Optional: Validate status transitions
    if (
      booking.status === BookingStatus.COMPLETED ||
      booking.status === BookingStatus.CANCELLED
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "This booking can no longer be updated.",
        },
        {
          status: 400,
        }
      );
    }

    const updatedBooking = await updateBookingStatus(
      bookingId,
      status as BookingStatus
    );

    return NextResponse.json({
      success: true,
      booking: updatedBooking,
    });
  } catch (error) {
    console.error("UPDATE_BOOKING_STATUS_ERROR", error);

    return NextResponse.json(
      {
        success: false,
        error: "Something went wrong.",
      },
      {
        status: 500,
      }
    );
  }
}