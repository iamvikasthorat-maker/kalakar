import { auth } from "@clerk/nextjs/server";
import { redirect, notFound } from "next/navigation";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import BookingDetailsPage from "@/components/booking/BookingDetailsPage";

import { prisma } from "@/lib/prisma";
import { syncCurrentUser } from "@/lib/services/user";

interface PageProps {
  params: Promise<{
    bookingId: string;
  }>;
}

export default async function BookingDetails({
  params,
}: PageProps) {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const user = await syncCurrentUser();

  if (!user) {
    redirect("/sign-in");
  }

  const { bookingId } = await params;

  const booking = await prisma.booking.findFirst({
    where: {
      id: bookingId,
      customerId: user.id,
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

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <BookingDetailsPage booking={booking} />
        </div>
      </main>

      <Footer />
    </>
  );
}