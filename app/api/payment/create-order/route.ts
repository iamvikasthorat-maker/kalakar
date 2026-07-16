import { NextRequest, NextResponse } from "next/server";
import { PaymentStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { razorpay } from "@/lib/razorpay";
import { syncCurrentUser } from "@/lib/services/user";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { bookingId } = body;

    if (!bookingId) {
      return NextResponse.json(
        { error: "Booking ID is required." },
        { status: 400 }
      );
    }

    const user = await syncCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized." },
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
        { error: "Booking not found." },
        { status: 404 }
      );
    }

    if (booking.customerId !== user.id) {
      return NextResponse.json(
        { error: "You are not allowed to pay for this booking." },
        { status: 403 }
      );
    }

    if (booking.paymentStatus === PaymentStatus.PAID) {
      return NextResponse.json(
        { error: "This booking has already been paid for." },
        { status: 409 }
      );
    }

    const amount = Math.round(booking.amount * 100);

    const order = await razorpay.orders.create({
      amount,
      currency: "INR",
      receipt: booking.id,
      notes: {
        bookingId: booking.id,
        artistId: booking.artistId,
        customerId: booking.customerId,
      },
    });

    await prisma.booking.update({
      where: {
        id: booking.id,
      },
      data: {
        razorpayOrderId: order.id,
        paymentAmount: booking.amount,
      },
    });

    return NextResponse.json({
      success: true,
      order,
      bookingId: booking.id,
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.error("Create Order Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to create Razorpay order.",
      },
      {
        status: 500,
      }
    );
  }
}
