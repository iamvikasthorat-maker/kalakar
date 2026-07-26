import { NextRequest, NextResponse } from "next/server";
import { PaymentStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { razorpay } from "@/lib/razorpay";
import { syncCurrentUser } from "@/lib/services/user";

export async function POST(req: NextRequest) {
  try {
    const { bookingId } = await req.json();

    if (!bookingId) {
      return NextResponse.json(
        {
          success: false,
          error: "Booking ID is required.",
        },
        { status: 400 }
      );
    }

    const user = await syncCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized.",
        },
        { status: 401 }
      );
    }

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
        { status: 404 }
      );
    }

    if (booking.customerId !== user.id) {
      return NextResponse.json(
        {
          success: false,
          error: "Access denied.",
        },
        { status: 403 }
      );
    }

    if (booking.paymentStatus === PaymentStatus.PAID) {
      return NextResponse.json(
        {
          success: false,
          error: "This booking has already been paid.",
        },
        { status: 409 }
      );
    }

    const amount = Math.round(Number(booking.amount) * 100);

    const order = await razorpay.orders.create({
      amount,
      currency: "INR",
      receipt: `${booking.id}-${Date.now()}`,
      notes: {
        bookingId: booking.id,
      },
    });

    await prisma.booking.update({
      where: {
        id: booking.id,
      },
      data: {
        razorpayOrderId: order.id,
        paymentStatus: PaymentStatus.PENDING,
        paymentAmount: booking.amount,
      },
    });

    return NextResponse.json({
      success: true,
      order,
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.error("Retry Payment Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to retry payment.",
      },
      {
        status: 500,
      }
    );
  }
}