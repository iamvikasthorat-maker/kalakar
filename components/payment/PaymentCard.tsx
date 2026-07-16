"use client";

import {
  CalendarDays,
  Clock3,
  MapPin,
  Users,
  Music2,
} from "lucide-react";

import BookingStatusBadge from "@/components/booking/BookingStatusBadge";
import PaymentSummary from "./PaymentSummary";
import PayNowButton from "./PayNowButton";

interface Props {
  booking: {
    id: string;
    eventName: string;
    eventType: string;
    eventDate: Date;
    eventTime: string;
    city: string;
    address: string;
    guestCount: number | null;
    amount: number;
    status:
      | "PENDING"
      | "ACCEPTED"
      | "REJECTED"
      | "AWAITING_PAYMENT"
      | "CONFIRMED"
      | "COMPLETED"
      | "CANCELLED";

    artist: {
      stageName: string | null;
      city: string;
      state: string;
      profileImage: string | null;

      category: {
        name: string;
      };

      user: {
        name: string | null;
      };
    };
  };
}

export default function PaymentCard({ booking }: Props) {
  const artistName =
    booking.artist.stageName ??
    booking.artist.user.name ??
    "Artist";

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      {/* Left Side */}
      <div className="lg:col-span-2 rounded-3xl border bg-white p-8 shadow-xl">
        <div className="flex items-center gap-6">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-3xl font-bold text-white">
            {artistName.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2 className="text-3xl font-bold">
              {artistName}
            </h2>

            <p className="mt-2 flex items-center gap-2 text-gray-500">
              <Music2 size={18} />
              {booking.artist.category.name}
            </p>

            <p className="mt-2 flex items-center gap-2 text-gray-500">
              <MapPin size={18} />
              {booking.artist.city}, {booking.artist.state}
            </p>
          </div>
        </div>

        <div className="my-8 border-t" />

        <div className="grid gap-6 md:grid-cols-2">
          <InfoCard
            icon={<CalendarDays size={20} />}
            label="Event Date"
            value={booking.eventDate.toLocaleDateString("en-IN")}
          />

          <InfoCard
            icon={<Clock3 size={20} />}
            label="Event Time"
            value={booking.eventTime}
          />

          <InfoCard
            icon={<Music2 size={20} />}
            label="Event Type"
            value={booking.eventType}
          />

          <InfoCard
            icon={<Users size={20} />}
            label="Guests"
            value={
              booking.guestCount
                ? booking.guestCount.toString()
                : "-"
            }
          />

          <InfoCard
            icon={<MapPin size={20} />}
            label="City"
            value={booking.city}
          />

          <div className="rounded-2xl border bg-slate-50 p-5">
            <p className="text-sm text-gray-500">
              Booking Status
            </p>

            <div className="mt-3">
              <BookingStatusBadge
                status={booking.status}
              />
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-2xl bg-slate-50 p-6">
          <h3 className="text-lg font-semibold">
            Event Address
          </h3>

          <p className="mt-2 text-gray-600">
            {booking.address}
          </p>
        </div>
      </div>

      {/* Right Side */}
      <div>
        <PaymentSummary booking={booking} />

        <div className="mt-6">
          <PayNowButton
            bookingId={booking.id}
            amount={booking.amount}
          />
        </div>
      </div>
    </div>
  );
}

function InfoCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border bg-slate-50 p-5">
      <div className="flex items-center gap-2 text-indigo-600">
        {icon}
      </div>

      <p className="mt-3 text-sm text-gray-500">
        {label}
      </p>

      <p className="mt-1 text-lg font-semibold">
        {value}
      </p>
    </div>
  );
}