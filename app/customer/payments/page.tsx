import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PaymentHistory from "@/components/payment/PaymentHistory";

import { syncCurrentUser } from "@/lib/services/user";
import { getCustomerPayments } from "@/lib/services/payment";

export default async function CustomerPaymentsPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const user = await syncCurrentUser();

  if (!user) {
    redirect("/sign-in");
  }

  const bookings = await getCustomerPayments(user.id);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <div className="mb-10">
            <h1 className="text-4xl font-bold text-slate-900">
              Payment History
            </h1>

            <p className="mt-3 text-slate-600">
              View all your booking payments, payment status,
              transaction IDs, and invoices in one place.
            </p>
          </div>

          <PaymentHistory bookings={bookings} />
        </div>
      </main>

      <Footer />
    </>
  );
}