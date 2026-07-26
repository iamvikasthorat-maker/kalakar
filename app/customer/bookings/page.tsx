import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import CustomerBookingsPage from "@/components/booking/CustomerBookingsPage";

import { prisma } from "@/lib/prisma";
import { syncCurrentUser } from "@/lib/services/user";

export default async function CustomerBookings() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const user = await syncCurrentUser();

  if (!user) {
    redirect("/sign-in");
  }

  const bookings = await prisma.booking.findMany({
    where: {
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
    orderBy: {
      eventDate: "desc",
    },
  });

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-10">

          <CustomerBookingsPage bookings={bookings} />

        </div>
      </main>

      <Footer />
    </>
  );
}