import { notFound } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import Script from "next/script";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import { prisma } from "@/lib/prisma";
import { syncCurrentUser } from "@/lib/services/user";

import PaymentCard from "@/components/payment/PaymentCard";

interface Props {
  params: Promise<{
    bookingId: string;
  }>;
}

export default async function PaymentPage({ params }: Props) {
  const { userId } = await auth();

  if (!userId) {
    notFound();
  }

  const user = await syncCurrentUser();

  if (!user) {
    notFound();
  }

  const { bookingId } = await params;

  const booking = await prisma.booking.findUnique({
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
    },
  });

  if (!booking) {
    notFound();
  }

  if (booking.customerId !== user.id) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 py-12">
        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-10">
            <h1 className="text-4xl font-bold">
              Complete Your Payment
            </h1>

            <p className="mt-2 text-gray-500">
              Secure your booking by completing the payment.
            </p>
          </div>

          <PaymentCard booking={booking} />

        </div>
      </main>
      <Script
            src="https://checkout.razorpay.com/v1/checkout.js"
            strategy="beforeInteractive"/>

      <Footer />
    </>
  );
}