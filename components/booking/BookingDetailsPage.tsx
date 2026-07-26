import Image from "next/image";

import Link from "next/link";
import BookingTimeline from "./BookingTimeline";
import BookingStatusBadge from "./BookingStatusBadge";
import PaymentStatusBadge from "../payment/PaymentStatusBadge";
import BookingActions from "./BookingActions";

interface Props {
  booking: any;
  role?: "customer" | "artist";
}

export default function BookingDetailsPage({
  booking,
  role="customer",
}: Props) {
  
  const artistName =
    booking.artist.stageName ||
    booking.artist.user.name ||
    "Artist";

  return (
    <div className="space-y-8">

      <div>

        <h1 className="text-4xl font-bold">
          Booking Details
        </h1>

        <p className="mt-2 text-slate-500">
          Complete information about your booking.
        </p>

      </div>

      <div className="rounded-3xl bg-white p-8 shadow">

        <div className="flex gap-6">

          <div className="relative h-28 w-28 overflow-hidden rounded-2xl">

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

          <div>

            <h2 className="text-3xl font-bold">
              {artistName}
            </h2>

            <p className="text-violet-700">
              {booking.artist.category.name}
            </p>

            <p className="mt-3">
              {booking.city}
            </p>

          </div>

        </div>

      </div>

      <div className="grid gap-6 lg:grid-cols-2">

        <div className="rounded-3xl bg-white p-8 shadow">

          <h2 className="text-xl font-bold">
            Event Information
          </h2>

          <div className="mt-6 space-y-4">

            <InfoRow
              label="Event"
              value={booking.eventName}
            />

            <InfoRow
              label="Type"
              value={booking.eventType}
            />

            <InfoRow
              label="Date"
              value={new Date(
                booking.eventDate
              ).toLocaleDateString("en-IN")}
            />

            <InfoRow
              label="Time"
              value={booking.eventTime}
            />

            <InfoRow
              label="Guests"
              value={booking.guestCount ?? "-"}
            />

          </div>

        </div>

        <div className="rounded-3xl bg-white p-8 shadow">

          <h2 className="text-xl font-bold">
            Payment
          </h2>

          <div className="mt-6 space-y-4">

            <InfoRow
              label="Amount"
              value={`₹${booking.amount}`}
            />

            <InfoRow
                label="Booking Status"
                value={<BookingStatusBadge status={booking.status} />}
            />

            <InfoRow
                label="Payment Status"
                value={
                <PaymentStatusBadge
                    status={booking.paymentStatus}
                 />
            }
        />

          </div>

        </div>

        </div>

        <BookingTimeline status={booking.status}
        
        />

        {booking.specialRequirements && (

        <div className="rounded-3xl bg-white p-8 shadow">

          <h2 className="text-xl font-bold">
            Special Requirements
          </h2>

          <p className="mt-4 whitespace-pre-wrap text-slate-600">
            {booking.specialRequirements}
          </p>

        </div>

      )}

      <div className="rounded-3xl bg-white p-8 shadow">
  <div className="flex flex-wrap gap-4">

    {role === "customer" ? (
      <>
        <Link
          href="/customer/bookings"
          className="rounded-xl border border-slate-300 px-6 py-3 font-semibold hover:bg-slate-50"
        >
          Back to My Bookings
        </Link>

        {booking.paymentStatus === "PENDING" && (
          <Link
            href={`/payment/${booking.id}`}
            className="rounded-xl bg-violet-700 px-6 py-3 font-semibold text-white hover:bg-violet-800"
          >
            Pay Now
          </Link>
        )}

        {(booking.status === "PENDING" ||
          booking.status === "ACCEPTED") && (
          <button className="rounded-xl bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700">
            Cancel Booking
          </button>
        )}

        {booking.status === "COMPLETED" && (
          <button className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700">
            Leave Review
          </button>
        )}
      </>
    ) : (
      <>
        <Link
          href="/artist/bookings"
          className="rounded-xl border border-slate-300 px-6 py-3 font-semibold hover:bg-slate-50"
        >
          Back to Bookings
        </Link>

        <div className="flex flex-wrap gap-3">
          <BookingActions
            bookingId={booking.id}
            status={booking.status}
          />
        </div>
      </>
    )}

  </div>
</div>

    </div>
  );
}

function InfoRow({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex justify-between border-b pb-3">

      <span className="text-slate-500">
        {label}
      </span>

      <span className="font-semibold">
        {value}
      </span>

    </div>
  );
}

