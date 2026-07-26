import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import CustomerDashboard from "@/components/dashboard/CustomerDashboard";

import { prisma } from "@/lib/prisma";
import { syncCurrentUser } from "@/lib/services/user";

export default async function CustomerPage() {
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
      eventDate: "asc",
    },
  });

  const upcomingBooking =
    bookings.find(
      (booking) =>
        booking.status === "CONFIRMED" ||
        booking.status === "ACCEPTED"
    ) ?? null;

  const totalSpent = bookings
    .filter((booking) => booking.paymentStatus === "PAID")
    .reduce(
      (sum, booking) => sum + (booking.paymentAmount ?? booking.amount),
      0
    );

  const pendingPayments = bookings.filter(
    (booking) => booking.paymentStatus === "PENDING"
  ).length;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <CustomerDashboard
            userName={user.name ?? "Customer"}
            stats={{
              totalBookings: bookings.length,
              totalSpent,
              pendingPayments,
              upcomingBookings: upcomingBooking ? 1 : 0,
            }}
            upcomingBooking={upcomingBooking ? {
        eventName: upcomingBooking.eventName,
        eventType: upcomingBooking.eventType,
        eventDate: upcomingBooking.eventDate.toISOString(),
        city: upcomingBooking.city,
        amount: upcomingBooking.amount,
        artist: {
          stageName: upcomingBooking.artist.stageName,
          user: {
            name: upcomingBooking.artist.user.name,
          },
          category: {
            name: upcomingBooking.artist.category.name,
          },
        },
      }
    : null
}
          />
        </div>
      </main>

      <Footer />
    </>
  );
}