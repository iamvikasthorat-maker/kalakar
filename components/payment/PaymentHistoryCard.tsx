"use client";

import Link from "next/link";
import { PaymentStatus } from "@prisma/client";
import {
  CalendarDays,
  IndianRupee,
  Receipt,
  User,
  CreditCard,
} from "lucide-react";

import PaymentStatusBadge from "./PaymentStatusBadge";
import RetryPaymentButton from "./RetryPaymentButton";

interface Props {
  booking: {
    id: string;
    eventName: string;
    eventType: string;
    eventDate: Date;
    amount: number;

    paymentStatus: PaymentStatus;
    paymentAmount: number | null;
    razorpayPaymentId: string | null;
    paidAt: Date | null;

    artist: {
      stageName: string | null;

      category: {
        name: string;
      };

      user: {
        name: string | null;
      };
    };
  };
}

export default function PaymentHistoryCard({
  booking,
}: Props) {
  const artistName =
    booking.artist.stageName ??
    booking.artist.user.name ??
    "Artist";

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:shadow-xl">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        {/* Left */}
        <div className="flex-1">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 text-2xl font-bold text-white">
              {artistName.charAt(0).toUpperCase()}
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                {booking.eventName}
              </h2>

              <p className="text-slate-500">
                {booking.eventType}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <InfoItem
              icon={<User size={18} />}
              label="Artist"
              value={artistName}
            />

            <InfoItem
              icon={<CreditCard size={18} />}
              label="Category"
              value={booking.artist.category.name}
            />

            <InfoItem
              icon={<CalendarDays size={18} />}
              label="Event Date"
              value={new Date(
                booking.eventDate
              ).toLocaleDateString("en-IN")}
            />

            <InfoItem
              icon={<IndianRupee size={18} />}
              label="Amount"
              value={`₹${booking.amount.toLocaleString(
                "en-IN"
              )}`}
            />
          </div>

          {booking.razorpayPaymentId && (
            <div className="mt-6 rounded-2xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">
                Transaction ID
              </p>

              <p className="mt-2 break-all font-mono text-sm">
                {booking.razorpayPaymentId}
              </p>
            </div>
          )}

          {booking.paidAt && (
            <p className="mt-4 text-sm text-slate-500">
              Paid on{" "}
              {new Date(
                booking.paidAt
              ).toLocaleString("en-IN")}
            </p>
          )}
        </div>

        {/* Right */}
        <div className="flex flex-col items-start gap-4 lg:items-end">
          <PaymentStatusBadge
            status={booking.paymentStatus}
          />

          {booking.paymentStatus ===
            PaymentStatus.FAILED && (
            <RetryPaymentButton
              bookingId={booking.id}
            />
          )}

          {booking.paymentStatus ===
            PaymentStatus.PAID && (
            <Link
              href={`/invoice/${booking.id}`}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700"
            >
              <Receipt size={18} />
              Download Invoice
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border bg-slate-50 p-4">
      <div className="flex items-center gap-2 text-indigo-600">
        {icon}
      </div>

      <p className="mt-3 text-sm text-slate-500">
        {label}
      </p>

      <p className="mt-1 font-semibold text-slate-900">
        {value}
      </p>
    </div>
  );
}