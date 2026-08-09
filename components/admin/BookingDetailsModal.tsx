"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  X,
  User,
  CalendarDays,
  MapPin,
  CreditCard,
  CheckCircle,
  Clock3,
  XCircle,
} from "lucide-react";

import { toast } from "sonner";

interface Booking {
  id: string;
  eventName: string;
  eventDate: Date | string;
  eventLocation?: string | null;
  guestCount?: number | null;

  status: string;
  paymentStatus: string;
  paymentAmount?: number | null;

  customer: {
    name: string | null;
    email: string;
  };

  artist: {
    stageName: string | null;

    user: {
      name: string | null;
      email?: string | null;
    };

    category: {
      name: string;
    };
  };
}

interface Props {
  booking: Booking | null;
  open: boolean;
  onClose: () => void;
}

export default function BookingDetailsModal({
  booking,
  open,
  onClose,
}: Props) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  if (!open || booking === null) {
    return null;
  }

  async function updateBooking(values: {
    status?: string;
    paymentStatus?: string;
  }) {
    try {
      setLoading(true);

      const response = await fetch(
        `/api/admin/bookings/${booking.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(values),
        }
      );

      if (!response.ok) {
        throw new Error("Failed");
      }

      toast.success("Booking updated successfully");

      router.refresh();
    } catch (error) {
      console.error(error);

      toast.error("Unable to update booking");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6">
      <div className="w-full max-w-4xl rounded-3xl bg-white shadow-2xl">
        {/* Header */}

        <div className="flex items-center justify-between border-b px-8 py-6">
          <div>
            <h2 className="text-3xl font-bold">
              Booking Details
            </h2>

            <p className="mt-1 text-slate-500">
              #{booking.id}
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl p-2 transition hover:bg-slate-100"
          >
            <X size={22} />
          </button>
        </div>

        {/* Body */}

        <div className="grid gap-6 p-8 md:grid-cols-2">
          {/* Customer */}

          <div className="rounded-2xl border p-6">
            <div className="mb-4 flex items-center gap-2">
              <User
                size={20}
                className="text-indigo-600"
              />

              <h3 className="font-semibold">
                Customer
              </h3>
            </div>

            <p className="font-semibold">
              {booking.customer.name ?? "-"}
            </p>

            <p className="text-slate-500">
              {booking.customer.email}
            </p>
          </div>

          {/* Artist */}

          <div className="rounded-2xl border p-6">
            <div className="mb-4 flex items-center gap-2">
              <User
                size={20}
                className="text-purple-600"
              />

              <h3 className="font-semibold">
                Artist
              </h3>
            </div>

            <p className="font-semibold">
              {booking.artist.stageName ??
                booking.artist.user.name ??
                "-"}
            </p>

            <p className="text-slate-500">
              {booking.artist.category.name}
            </p>
          </div>

          {/* Event */}

          <div className="rounded-2xl border p-6">
            <div className="mb-4 flex items-center gap-2">
              <CalendarDays
                size={20}
                className="text-emerald-600"
              />

              <h3 className="font-semibold">
                Event
              </h3>
            </div>

            <p className="font-semibold">
              {booking.eventName}
            </p>

            <p className="text-slate-500">
              {new Date(
                booking.eventDate
              ).toLocaleDateString("en-IN")}
            </p>

            {booking.eventLocation && (
              <div className="mt-2 flex items-center gap-2 text-slate-500">
                <MapPin size={16} />
                {booking.eventLocation}
              </div>
            )}

            {booking.guestCount != null && (
              <p className="mt-2 text-slate-500">
                Guests : {booking.guestCount}
              </p>
            )}
          </div>

          {/* Payment */}

          <div className="rounded-2xl border p-6">
            <div className="mb-4 flex items-center gap-2">
              <CreditCard
                size={20}
                className="text-amber-600"
              />

              <h3 className="font-semibold">
                Payment
              </h3>
            </div>

            <p className="text-3xl font-bold">
              ₹
              {(booking.paymentAmount ?? 0).toLocaleString(
                "en-IN"
              )}
            </p>

            <p className="mt-3">
              Payment Status:
              <span className="ml-2 font-semibold">
                {booking.paymentStatus}
              </span>
            </p>

            <p>
              Booking Status:
              <span className="ml-2 font-semibold">
                {booking.status}
              </span>
            </p>
          </div>
        </div>

        {/* Footer */}

        <div className="flex flex-wrap gap-3 border-t px-8 py-6">
          <button
            disabled={loading}
            onClick={() =>
              updateBooking({
                status: "CONFIRMED",
              })
            }
            className="flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Clock3 size={18} />
            Confirm
          </button>

          <button
            disabled={loading}
            onClick={() =>
              updateBooking({
                status: "COMPLETED",
              })
            }
            className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <CheckCircle size={18} />
            Complete
          </button>

          <button
            disabled={loading}
            onClick={() =>
              updateBooking({
                status: "CANCELLED",
              })
            }
            className="flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <XCircle size={18} />
            Cancel
          </button>

          <button
            disabled={loading}
            onClick={() =>
              updateBooking({
                paymentStatus: "PAID",
              })
            }
            className="rounded-xl bg-amber-500 px-5 py-3 font-medium text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Mark Paid
          </button>

          <button
            onClick={onClose}
            className="ml-auto rounded-xl border px-5 py-3 transition hover:bg-slate-100"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}