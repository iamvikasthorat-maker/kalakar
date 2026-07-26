import Image from "next/image";
import Link from "next/link";

import {
  CalendarDays,
  IndianRupee,
  MapPin,
  User,
  CreditCard,
  Clock3,
} from "lucide-react";

interface Props {
  booking: any;
}

const bookingStatus = {
  PENDING: "bg-yellow-100 text-yellow-700",
  ACCEPTED: "bg-blue-100 text-blue-700",
  CONFIRMED: "bg-green-100 text-green-700",
  COMPLETED: "bg-emerald-100 text-emerald-700",
  CANCELLED: "bg-red-100 text-red-700",
  REJECTED: "bg-red-100 text-red-700",
  AWAITING_PAYMENT: "bg-orange-100 text-orange-700",
};

const paymentStatus = {
  PENDING: "bg-yellow-100 text-yellow-700",
  PAID: "bg-green-100 text-green-700",
  FAILED: "bg-red-100 text-red-700",
  REFUNDED: "bg-slate-100 text-slate-700",
};

export default function CustomerBookingCard({
  booking,
}: Props) {
  const artistName =
    booking.artist.stageName ||
    booking.artist.user.name ||
    "Artist";

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-xl">

      <div className="flex flex-col gap-6 lg:flex-row lg:justify-between">

        {/* LEFT */}

        <div className="flex gap-5">

          <div className="relative h-24 w-24 overflow-hidden rounded-2xl bg-slate-100">

            <Image
              src={
                booking.artist.profileImage ||
                booking.artist.user.imageUrl ||
                "/images/default-avatar.png"
              }
              alt={artistName}
              fill
              className="object-cover"
            />

          </div>

          <div className="space-y-3">

            <div className="flex flex-wrap items-center gap-2">

              <h2 className="text-2xl font-bold">
                {booking.eventName}
              </h2>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  bookingStatus[
                    booking.status as keyof typeof bookingStatus
                  ]
                }`}
              >
                {booking.status.replaceAll("_", " ")}
              </span>

            </div>

            <p className="font-semibold text-violet-700">
              {artistName}
            </p>

            <p className="text-slate-500">
              {booking.artist.category.name}
            </p>

            <div className="flex flex-wrap gap-5 text-sm text-slate-600">

              <span className="flex items-center gap-2">
                <CalendarDays size={16} />
                {new Date(
                  booking.eventDate
                ).toLocaleDateString("en-IN")}
              </span>

              <span className="flex items-center gap-2">
                <Clock3 size={16} />
                {booking.eventTime}
              </span>

              <span className="flex items-center gap-2">
                <MapPin size={16} />
                {booking.city}
              </span>

            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="flex flex-col items-end justify-between">

          <div>

            <div className="flex items-center text-3xl font-bold text-violet-700">

              <IndianRupee size={24} />

              {booking.amount.toLocaleString("en-IN")}

            </div>

            <div
              className={`mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${
                paymentStatus[
                  booking.paymentStatus as keyof typeof paymentStatus
                ]
              }`}
            >
              <CreditCard size={16} />

              {booking.paymentStatus}

            </div>

          </div>

          <div className="mt-6 flex gap-3">

            <Link
              href={`/customer/bookings/${booking.id}`}
              className="rounded-xl bg-violet-700 px-5 py-2 font-semibold text-white hover:bg-violet-800"
            >
              View
            </Link>

            {booking.paymentStatus === "PENDING" && (
              <Link
                href={`/customer/bookings/${booking.id}`}
                className="rounded-xl border border-violet-700 px-5 py-2 font-semibold text-violet-700 hover:bg-violet-50"
              >
                Pay Now
              </Link>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}