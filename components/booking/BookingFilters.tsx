"use client";

import { Search, Filter } from "lucide-react";

export type BookingFilterStatus =
  | "ALL"
  | "PENDING"
  | "ACCEPTED"
  | "COMPLETED"
  | "REJECTED"
  | "CANCELLED";

interface BookingFiltersProps {
  search: string;
  status: BookingFilterStatus;
  onSearchChange: (value: string) => void;
  onStatusChange: (status: BookingFilterStatus) => void;
}

const statuses: BookingFilterStatus[] = [
  "ALL",
  "PENDING",
  "ACCEPTED",
  "COMPLETED",
  "REJECTED",
  "CANCELLED",
];

export default function BookingFilters({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: BookingFiltersProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Search */}
        <div className="relative w-full lg:max-w-md">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by artist, customer or booking..."
            className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          />
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-3">
          <Filter className="h-5 w-5 text-gray-500" />

          <select
            value={status}
            onChange={(e) =>
              onStatusChange(e.target.value as BookingFilterStatus)
            }
            className="rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          >
            {statuses.map((item) => (
              <option key={item} value={item}>
                {item.charAt(0) + item.slice(1).toLowerCase()}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}