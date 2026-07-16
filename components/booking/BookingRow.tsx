"use client";

import { BookingStatus } from "@prisma/client";
import { CalendarDays, MapPin, User, IndianRupee } from "lucide-react";

import BookingStatusBadge from "./BookingStatusBadge";
import BookingActions from "./BookingActions";

interface BookingRowProps {
  booking: {
    id: string;
    eventName: string;
    eventType: string;
    eventDate: Date;
    city: string;
    amount: number;
    status: BookingStatus;

    customer: {
      name: string | null;
      email: string;
    };
  };
}

export default function BookingRow({
  booking,
}: BookingRowProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

        {/* Left Section */}
        <div className="flex-1">

          <h3 className="text-lg font-bold text-gray-900">
            {booking.eventName}
          </h3>

          <p className="text-sm text-gray-500">
            {booking.eventType}
          </p>

          <div className="mt-4 space-y-2 text-sm text-gray-600">

            <div className="flex items-center gap-2">
              <User size={16} />
              <span>
                {booking.customer.name ?? "Unknown Customer"}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <CalendarDays size={16} />
              <span>
                {new Date(
                  booking.eventDate
                ).toLocaleDateString()}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <MapPin size={16} />
              <span>{booking.city}</span>
            </div>

            <div className="flex items-center gap-2">
              <IndianRupee size={16} />
              <span>
                ₹{booking.amount.toLocaleString()}
              </span>
            </div>

          </div>
        </div>

        {/* Right Section */}

        <div className="flex flex-col items-end gap-4">

          <BookingStatusBadge
            status={booking.status}
          />

          <BookingActions
            bookingId={booking.id}
            status={booking.status}
          />

        </div>
      </div>
    </div>
  );
}