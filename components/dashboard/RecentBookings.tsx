import Link from "next/link";
import Image from "next/image";
import BookingStatusBadge from "@/components/booking/BookingStatusBadge";
import { BookingStatus } from "@prisma/client";
import {
  CalendarDays,
  MapPin,
  ArrowRight,
} from "lucide-react";

interface Booking {
  id: string;
  eventType: string;
  eventDate: Date;
  city: string;
  amount: number;
  status: BookingStatus;
  customer: {
    name: string | null;
    imageUrl: string | null;
  };
}

interface RecentBookingsProps {
  bookings: Booking[];
}


export default function RecentBookings({
  bookings,
}: RecentBookingsProps) {
  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Recent Bookings
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Your latest booking requests
          </p>
        </div>

        <Link
          href="/artist/bookings"
          className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50"
        >
          View All
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {bookings.length === 0 ? (
        <div className="flex h-72 items-center justify-center text-slate-500">
          No bookings yet.
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="flex flex-col gap-5 p-6 transition hover:bg-slate-50 lg:flex-row lg:items-center lg:justify-between"
            >
              {/* Left */}
              <div className="flex items-center gap-4">
                {booking.customer.imageUrl ? (
                  <Image
                    src={booking.customer.imageUrl}
                    alt={booking.customer.name ?? "Customer"}
                    width={56}
                    height={56}
                    className="h-14 w-14 rounded-2xl object-cover"
                  />
                ) : (
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-lg font-bold text-white">
                    {(booking.customer.name ?? "C")
                      .charAt(0)
                      .toUpperCase()}
                  </div>
                )}

                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {booking.customer.name ?? "Customer"}
                  </h3>

                  <p className="text-sm text-slate-500">
                    {booking.eventType}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-5 text-sm text-slate-500">
                    <div className="flex items-center gap-2">
                      <CalendarDays className="h-4 w-4" />
                      {new Date(
                        booking.eventDate
                      ).toLocaleDateString("en-IN")}
                    </div>

                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      {booking.city}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right */}
              <div className="flex items-center justify-between gap-6 lg:flex-col lg:items-end">
                <div className="text-right">
                  <p className="text-xs uppercase tracking-wide text-slate-400">
                    Booking Amount
                  </p>

                  <p className="mt-1 text-2xl font-bold text-emerald-600">
                    ₹{booking.amount.toLocaleString("en-IN")}
                  </p>
                </div>

                <BookingStatusBadge status={booking.status} />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}