import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

import { prisma } from "@/lib/prisma";
import { syncCurrentUser } from "@/lib/services/user";
import { createReview } from "@/lib/services/review";

export async function POST(req: NextRequest) {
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

    const body = await req.json();

    const {
      bookingId,
      rating,
      comment,
    } = body;

    if (!bookingId) {
      return NextResponse.json(
        {
          success: false,
          error: "Booking ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      typeof rating !== "number" ||
      rating < 1 ||
      rating > 5
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Rating must be between 1 and 5.",
        },
        {
          status: 400,
        }
      );
    }

    const booking = await prisma.booking.findUnique({
      where: {
        id: bookingId,
      },
      include: {
        review: true,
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

    if (booking.customerId !== user.id) {
      return NextResponse.json(
        {
          success: false,
          error: "You are not allowed to review this booking.",
        },
        {
          status: 403,
        }
      );
    }

    if (booking.status !== "COMPLETED") {
      return NextResponse.json(
        {
          success: false,
          error: "Only completed bookings can be reviewed.",
        },
        {
          status: 400,
        }
      );
    }

    if (booking.review) {
      return NextResponse.json(
        {
          success: false,
          error: "You have already reviewed this booking.",
        },
        {
          status: 400,
        }
      );
    }

    const review = await createReview({
      bookingId: booking.id,
      artistId: booking.artistId,
      customerId: user.id,
      rating,
      comment,
    });

    return NextResponse.json({
      success: true,
      review,
    });
  } catch (error) {
    console.error("CREATE_REVIEW_ERROR", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Something went wrong.",
      },
      {
        status: 500,
      }
    );
  }
}