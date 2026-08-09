"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface Artist {
  id: string;
  stageName: string | null;
  city: string;
  state: string;
  bio: string | null;
  experience: number;
  price: number;
  rating: number;
  verified: boolean;
  featured: boolean;
  images: string[];

  user: {
    name: string | null;
    email: string;
  };

  category: {
    name: string;
  };
}

interface Props {
  artist: Artist | null;
  open: boolean;
  onClose: () => void;
}

export default function ArtistDetailsModal({
  artist,
  open,
  onClose,
}: Props) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  if (!open || !artist) return null;

  const currentArtist = artist;

  const image =
    currentArtist.images.length > 0
      ? currentArtist.images[0]
      : "https://placehold.co/500x500?text=Artist";

  async function updateVerification() {
    const confirmAction = window.confirm(
      currentArtist.verified
        ? "Remove verification from this artist?"
        : "Verify this artist?"
    );

    if (!confirmAction) return;

    try {
      setLoading(true);

      const res = await fetch(
        `/api/admin/artists/${currentArtist.id}/verify`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            verified: !currentArtist.verified,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message ?? "Update failed.");
      }

      toast.success(data.message);

      router.refresh();

      onClose();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  async function updateFeatured() {
    const confirmAction = window.confirm(
      currentArtist.featured
        ? "Remove artist from featured list?"
        : "Feature this artist?"
    );

    if (!confirmAction) return;

    try {
      setLoading(true);

      const res = await fetch(
        `/api/admin/artists/${currentArtist.id}/feature`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            featured: !currentArtist.featured,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message ?? "Update failed.");
      }

      toast.success(data.message);

      router.refresh();

      onClose();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6">
      <div className="w-full max-w-5xl rounded-3xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b p-6">
          <div>
            <h2 className="text-3xl font-bold">
              Artist Details
            </h2>

            <p className="text-slate-500">
              Complete artist profile
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-3xl text-slate-500 transition hover:text-red-500"
          >
            ×
          </button>
        </div>

        <div className="grid gap-8 p-8 lg:grid-cols-3">

          {/* Left Side */}

          <div className="space-y-6">

            <img
              src={image}
              alt={currentArtist.stageName ?? "Artist"}
              className="h-56 w-56 rounded-2xl object-cover shadow"
            />

            <div>

              <h3 className="text-2xl font-bold">
                {currentArtist.stageName ??
                  currentArtist.user.name ??
                  "Unnamed Artist"}
              </h3>

              <p className="text-slate-500">
                {currentArtist.category.name}
              </p>

            </div>

            <div className="space-y-3 rounded-xl bg-slate-100 p-5">

              <p>
                ⭐ Rating:
                <strong>
                  {" "}
                  {currentArtist.rating.toFixed(1)}
                </strong>
              </p>

              <p>
                💰 Starting Price:
                <strong>
                  {" "}
                  ₹{currentArtist.price.toLocaleString()}
                </strong>
              </p>

              <p>
                📍 {currentArtist.city}, {currentArtist.state}
              </p>

              <p>
                💼 Experience: {currentArtist.experience} years
              </p>

            </div>

          </div>

          {/* Right Side */}

          <div className="space-y-6 lg:col-span-2">

            <div className="grid gap-5 md:grid-cols-2">

              <Card
                title="Full Name"
                value={currentArtist.user.name ?? "-"}
              />

              <Card
                title="Email"
                value={currentArtist.user.email}
              />

              <Card
                title="Verification"
                value={
                  currentArtist.verified
                    ? "✅ Verified"
                    : "🟡 Pending"
                }
              />

              <Card
                title="Featured"
                value={
                  currentArtist.featured
                    ? "⭐ Featured"
                    : "No"
                }
              />

            </div>

            <div className="rounded-2xl border p-6">

              <h4 className="mb-3 text-lg font-bold">
                About Artist
              </h4>

              <p className="whitespace-pre-line leading-7 text-slate-600">
                {currentArtist.bio ??
                  "No biography available."}
              </p>

            </div>

            <div className="flex flex-wrap gap-4">

              <button
                onClick={updateVerification}
                disabled={loading}
                className={`rounded-xl px-6 py-3 font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50 ${
                  currentArtist.verified
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-emerald-600 hover:bg-emerald-700"
                }`}
              >
                {loading
                  ? "Please wait..."
                  : currentArtist.verified
                  ? "Unverify Artist"
                  : "Verify Artist"}
              </button>

              <button
                onClick={updateFeatured}
                disabled={loading}
                className={`rounded-xl px-6 py-3 font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50 ${
                  currentArtist.featured
                    ? "bg-orange-500 hover:bg-orange-600"
                    : "bg-indigo-600 hover:bg-indigo-700"
                }`}
              >
                {loading
                  ? "Please wait..."
                  : currentArtist.featured
                  ? "Remove Feature"
                  : "Feature Artist"}
              </button>

              <button
                onClick={onClose}
                disabled={loading}
                className="rounded-xl border border-slate-300 px-6 py-3 font-semibold transition hover:bg-slate-100 disabled:opacity-50"
              >
                Close
              </button>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

function Card({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

      <p className="text-sm font-medium text-slate-500">
        {title}
      </p>

      <p className="mt-2 break-words text-lg font-semibold text-slate-900">
        {value}
      </p>

    </div>
  );
}