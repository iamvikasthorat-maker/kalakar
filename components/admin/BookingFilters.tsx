"use client";

import { Search } from "lucide-react";

interface Props {
  search: string;
  setSearch: (value: string) => void;

  status: string;
  setStatus: (value: string) => void;

  payment: string;
  setPayment: (value: string) => void;
}

export default function BookingFilters({
  search,
  setSearch,
  status,
  setStatus,
  payment,
  setPayment,
}: Props) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow">

      <div className="grid gap-4 lg:grid-cols-3">

        {/* Search */}

        <div className="relative">

          <Search
            className="absolute left-3 top-3.5 text-slate-400"
            size={18}
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search bookings..."
            className="w-full rounded-xl border border-slate-300 py-3 pl-10 pr-4 outline-none transition focus:border-indigo-500"
          />

        </div>

        {/* Booking Status */}

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
        >
          <option value="ALL">All Status</option>
          <option value="PENDING">Pending</option>
          <option value="CONFIRMED">Confirmed</option>
          <option value="COMPLETED">Completed</option>
          <option value="CANCELLED">Cancelled</option>
        </select>

        {/* Payment Status */}

        <select
          value={payment}
          onChange={(e) => setPayment(e.target.value)}
          className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
        >
          <option value="ALL">All Payments</option>
          <option value="PENDING">Pending</option>
          <option value="PAID">Paid</option>
          <option value="FAILED">Failed</option>
        </select>

      </div>

    </div>
  );
}