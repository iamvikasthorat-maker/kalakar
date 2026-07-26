"use client";

import { useMemo, useState } from "react";
import { BookingStatus } from "@prisma/client";
import { Search } from "lucide-react";

import BookingRow from "./BookingRow";

interface Booking {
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
}

interface Props {
  bookings: Booking[];
}

export default function BookingTable({
  bookings,
}: Props) {
  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState<
    BookingStatus | "ALL"
  >("ALL");

  const filteredBookings = useMemo(() => {
  return [...bookings]
    .filter((booking) => {
      const query = search.toLowerCase();

      const matchesSearch =
        booking.eventName.toLowerCase().includes(query) ||
        booking.eventType.toLowerCase().includes(query) ||
        booking.city.toLowerCase().includes(query) ||
        booking.customer.name?.toLowerCase().includes(query) ||
        booking.customer.email.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "ALL" ||
        booking.status === statusFilter;

      return matchesSearch && matchesStatus;
    })
    .sort(
      (a, b) =>
        new Date(b.eventDate).getTime() -
        new Date(a.eventDate).getTime()
    );
  }, [bookings, search, statusFilter]);

  return (
    <div className="space-y-6">

      {/* Header */}

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        <div className="relative w-full md:max-w-md">

          <Search
            size={18}
            className="absolute left-3 top-3 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search bookings..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full rounded-xl border border-gray-300 py-3 pl-10 pr-4 outline-none focus:border-purple-600"
          />

        </div>

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(
              e.target.value as BookingStatus | "ALL"
            )
          }
          className="rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-purple-600"
        >
          <option value="ALL">All Bookings</option>
          <option value="PENDING">Pending</option>
          <option value="ACCEPTED">Accepted</option>
          <option value="REJECTED">Rejected</option>
          <option value="COMPLETED">Completed</option>
          <option value="CANCELLED">Cancelled</option>
        </select>

      </div>

      {/* Booking List */}

      <div className="space-y-4">

        {filteredBookings.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center">

            <h3 className="text-xl font-semibold">
              No bookings found
            </h3>

            <p className="mt-2 text-gray-500">
              Try changing your search or filter.
            </p>

          </div>
        ) : (
          filteredBookings.map((booking) => (
            <BookingRow
              key={booking.id}
              booking={booking}
            />
          ))
        )}

      </div>
    </div>
  );
}