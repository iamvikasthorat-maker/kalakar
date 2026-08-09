import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { PaymentStatus, BookingStatus, NotificationType } from "@prisma/client";
import { prisma } from "@/lib/prisma";


export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      bookingId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = body;

    if (
      !bookingId ||
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing payment details.",
        },
        {
          status: 400,
        }
      );
    }

    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (generatedSignature !== razorpay_signature) {
      await prisma.booking.update({
        where: {
          id: bookingId,
        },
        data: {
          paymentStatus: PaymentStatus.FAILED,
        },
      });

      return NextResponse.json(
        {
          success: false,
          error: "Payment verification failed.",
        },
        {
          status: 400,
        }
      );
    }

    const booking = await prisma.booking.update({
  where: {
    id: bookingId,
  },
  data: {
    status: BookingStatus.CONFIRMED,
    paymentStatus: PaymentStatus.PAID,
    razorpayOrderId: razorpay_order_id,
    razorpayPaymentId: razorpay_payment_id,
    razorpaySignature: razorpay_signature,
    paidAt: new Date(),
  },
});

await prisma.notification.create({
  data: {
    userId: booking.artistId,
    bookingId: booking.id,
    type: NotificationType.PAYMENT_RECEIVED,
    title: "Payment Received",
    message: `Payment received for "${booking.eventName}". Booking is now confirmed.`,
  },
});

    return NextResponse.json({
      success: true,
      message: "Payment verified successfully.",
    });
  } catch (error) {
    console.error("Verify Payment Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Something went wrong while verifying payment.",
      },
      {
        status: 500,
      }
    );
  }
}