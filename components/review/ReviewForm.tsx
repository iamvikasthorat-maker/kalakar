"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Star } from "lucide-react";

interface Props {
  bookingId: string;
}

export default function ReviewForm({
  bookingId,
}: Props) {
  const router = useRouter();

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const [loading, setLoading] = useState(false);

  async function submitReview() {
    try {
      setLoading(true);

      const response = await fetch(
        "/api/reviews/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            bookingId,
            rating,
            comment,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.error);
        return;
      }

      alert("Review submitted successfully!");

      router.refresh();
    } catch (error) {
      console.error(error);

      alert("Unable to submit review.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-bold">
        Leave a Review
      </h2>

      <p className="mt-2 text-slate-500">
        Share your experience with this artist.
      </p>

      <div className="mt-6 flex gap-2">
        {[1, 2, 3, 4, 5].map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setRating(value)}
          >
            <Star
              size={32}
              className={
                value <= rating
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-slate-300"
              }
            />
          </button>
        ))}
      </div>

      <textarea
        rows={5}
        value={comment}
        onChange={(e) =>
          setComment(e.target.value)
        }
        placeholder="Tell others about your experience..."
        className="mt-6 w-full rounded-2xl border border-slate-300 p-4 outline-none focus:border-violet-600"
      />

      <button
        onClick={submitReview}
        disabled={loading}
        className="mt-6 rounded-2xl bg-violet-700 px-6 py-3 font-semibold text-white transition hover:bg-violet-800 disabled:opacity-60"
      >
        {loading
          ? "Submitting..."
          : "Submit Review"}
      </button>
    </div>
  );
}