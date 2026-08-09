"use client";

import { useMemo, useState } from "react";

import BookingFilters from "./BookingFilters";

import BookingDetailsModal from "./BookingDetailsModal";

interface Booking {
  id: string;
  eventName: string;
  eventDate: Date;
  status: string;
  paymentStatus: string;

  customer: {
    name: string | null;
    email: string;
  };

  artist: {
    stageName: string | null;

    user: {
      name: string | null;
    };

    category: {
      name: string;
    };
  };
}

interface Props {
  bookings: Booking[];
}

export default function BookingsTable({
  bookings,
}: Props) {
  const [search, setSearch] = useState("");

  const [status, setStatus] = useState("ALL");

  const [payment, setPayment] =
    useState("ALL");

    const [selectedBooking, setSelectedBooking] = useState<any>(null);
    const [openModal, setOpenModal] = useState(false);

    function handleViewBooking(booking: any) {
    setSelectedBooking(booking);
    setOpenModal(true);
}


  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        booking.customer.name
          ?.toLowerCase()
          .includes(searchText) ||

        booking.artist.stageName
          ?.toLowerCase()
          .includes(searchText) ||

        booking.artist.user.name
          ?.toLowerCase()
          .includes(searchText) ||

        booking.eventName
          .toLowerCase()
          .includes(searchText);

      const matchesStatus =
        status === "ALL" ||
        booking.status === status;

      const matchesPayment =
        payment === "ALL" ||
        booking.paymentStatus === payment;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesPayment
      );
    });
  }, [bookings, search, status, payment]);

  return (
    <div className="space-y-6">

      <BookingFilters
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
        payment={payment}
        setPayment={setPayment}
      />

      {(() => {
        return (
          <>
            {/* existing table */}

            <BookingDetailsModal
              booking={selectedBooking}
              open={openModal}
              onClose={() => setOpenModal(false)}
            />
          </>
        );
      })()}

      <div className="overflow-hidden rounded-2xl bg-white shadow">

        <table className="min-w-full">

          <thead className="bg-slate-50">

            <tr>

              <th className="px-6 py-4 text-left">
                Customer
              </th>

              <th className="px-6 py-4 text-left">
                Artist
              </th>

              <th className="px-6 py-4 text-left">
                Event
              </th>

              <th className="px-6 py-4 text-left">
                Date
              </th>

              <th className="px-6 py-4 text-left">
                Booking
              </th>

              <th className="px-6 py-4 text-left">
                Payment
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredBookings.length === 0 ? (

              <tr>

                <td
                  colSpan={6}
                  className="py-12 text-center text-slate-500"
                >
                  No bookings found.
                </td>

              </tr>

            ) : (

              filteredBookings.map(
                (booking) => (
                  <tr
                    key={booking.id}
                    className="border-t transition-colors hover:bg-indigo-50"
                  >
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold">
                          {booking.customer.name}
                        </p>

                        <p className="text-sm text-slate-500">
                          {booking.customer.email}
                        </p>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleViewBooking(booking)}
                        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
                      >
                        View
                      </button>
                    </td>

                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold">
                          {booking.artist.stageName ??
                            booking.artist.user.name}
                        </p>

                        <p className="text-sm text-slate-500">
                          {
                            booking.artist.category
                              .name
                          }
                        </p>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      {booking.eventName}
                    </td>

                    <td className="px-6 py-4">
                      {new Date(
                        booking.eventDate
                      ).toLocaleDateString(
                        "en-IN"
                      )}
                    </td>

                    <td className="px-6 py-4">
  <span
    className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${
      booking.status === "PENDING"
        ? "bg-amber-100 text-amber-700"
        : booking.status === "CONFIRMED"
        ? "bg-sky-100 text-sky-700"
        : booking.status === "COMPLETED"
        ? "bg-emerald-100 text-emerald-700"
        : booking.status === "CANCELLED"
        ? "bg-red-100 text-red-700"
        : "bg-slate-100 text-slate-700"
    }`}
  >
    {booking.status === "PENDING"
  ? "⏳ Pending"
  : booking.status === "CONFIRMED"
  ? "🔵 Confirmed"
  : booking.status === "COMPLETED"
  ? "✅ Completed"
  : booking.status === "CANCELLED"
  ? "❌ Cancelled"
  : booking.status}
  </span>
</td>

                    <td className="px-6 py-4">
  <span
    className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${
      booking.paymentStatus === "PENDING"
        ? "bg-amber-100 text-amber-700"
        : booking.paymentStatus === "PAID"
        ? "bg-emerald-100 text-emerald-700"
        : booking.paymentStatus === "FAILED"
        ? "bg-red-100 text-red-700"
        : "bg-slate-100 text-slate-700"
    }`}
  >
    {booking.paymentStatus === "PENDING"
  ? "⏳ Pending"
  : booking.paymentStatus === "PAID"
  ? "✅ Paid"
  : booking.paymentStatus === "FAILED"
  ? "❌ Failed"
  : booking.paymentStatus}
  </span>
</td>

                  </tr>
                )
              )

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}