import { NextRequest, NextResponse } from "next/server";

import {
  BookingStatus,
  PaymentStatus,
} from "@prisma/client";

import { prisma } from "@/lib/prisma";

export async function POST(
  req: NextRequest
) {
  try {
    const {
      bookingId,
      razorpayOrderId,
    } = await req.json();

    if (!bookingId) {
      return NextResponse.json(
        {
          error: "Booking ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    await prisma.booking.update({
      where: {
        id: bookingId,
      },
      data: {
        paymentStatus:
          PaymentStatus.FAILED,

        status:
          BookingStatus.PENDING,

        razorpayOrderId,
      },
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(
      "PAYMENT_FAILURE_ERROR",
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to update failed payment.",
      },
      {
        status: 500,
      }
    );
  }
}