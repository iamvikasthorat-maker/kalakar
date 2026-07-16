"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Props = {
  bookingId: string;
};

export default function BookingActions({
  bookingId,
}: Props) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  async function updateStatus(
    status: "ACCEPTED" | "REJECTED"
  ) {
    try {
      setLoading(true);

      const response = await fetch(
        `/api/bookings/${bookingId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update booking");
      }

      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex gap-2">

      <button
        disabled={loading}
        onClick={() => updateStatus("ACCEPTED")}
        className="rounded-lg bg-green-600 px-3 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50"
      >
        {loading ? "Please wait..." : "Accept"}
      </button>

      <button
        disabled={loading}
        onClick={() => updateStatus("REJECTED")}
        className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
      >
        {loading ? "Please wait..." : "Reject"}
      </button>

    </div>
  );
}