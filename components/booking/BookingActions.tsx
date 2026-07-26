"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BookingStatus } from "@prisma/client";

import Button from "@/components/ui/Button";

interface Props {
  bookingId: string;
  status: BookingStatus;
}

export default function BookingActions({
  bookingId,
  status,
}: Props) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  async function updateStatus(newStatus: BookingStatus) {
    try {
      setLoading(true);

      const response = await fetch(
        "/api/bookings/update-status",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            bookingId,
            status: newStatus,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Something went wrong");
        return;
      }

      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Unable to update booking.");
    } finally {
      setLoading(false);
    }
  }

  switch (status) {
    case BookingStatus.PENDING:
      return (
        <div className="flex flex-wrap gap-2">
          <Button
            variant="success"
            disabled={loading}
            onClick={() => updateStatus(BookingStatus.ACCEPTED)}
          >
            Accept
          </Button>

          <Button
            variant="danger"
            disabled={loading}
            onClick={() => updateStatus(BookingStatus.REJECTED)}
          >
            Reject
          </Button>
        </div>
      );

    case BookingStatus.ACCEPTED:
      return (
        <Button
          variant="primary"
          disabled={loading}
          onClick={() =>
            updateStatus(BookingStatus.AWAITING_PAYMENT)
          }
        >
          Await Payment
        </Button>
      );

    case BookingStatus.AWAITING_PAYMENT:
      return (
        <Button
          variant="success"
          disabled={loading}
          onClick={() =>
            updateStatus(BookingStatus.CONFIRMED)
          }
        >
          Confirm Booking
        </Button>
      );

    case BookingStatus.CONFIRMED:
      return (
        <Button
          variant="primary"
          disabled={loading}
          onClick={() =>
            updateStatus(BookingStatus.COMPLETED)
          }
        >
          Mark Completed
        </Button>
      );

    case BookingStatus.COMPLETED:
      return (
        <span className="font-medium text-emerald-600">
          ✅ Event Completed
        </span>
      );

    case BookingStatus.REJECTED:
      return (
        <span className="font-medium text-red-600">
          ❌ Booking Rejected
        </span>
      );

    case BookingStatus.CANCELLED:
      return (
        <span className="font-medium text-gray-500">
          Booking Cancelled
        </span>
      );

    default:
      return null;
  }
}