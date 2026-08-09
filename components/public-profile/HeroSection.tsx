"use client";

import Image from "next/image";
import Link from "next/link";

import {
  BadgeCheck,
  MapPin,
  IndianRupee,
  Star,
  Share2,
  Heart,
} from "lucide-react";

import FollowButton from "@/components/artist/FollowButton";

interface HeroSectionProps {
  artist: {
    id: string;

    stageName: string | null;

    city: string;
    state: string;

    price: number;

    rating: number;
    totalReviews: number;

    verified: boolean;

    profileImage: string | null;
    coverImage: string | null;

    category: {
      name: string;
    };

    user: {
      name: string | null;
    };

    followers: {
      id: string;
    }[];

    _count: {
      followers: number;
    };
  };
}

export default function HeroSection({
  artist,
}: HeroSectionProps) {
  const artistName =
    artist.stageName ||
    artist.user.name ||
    "Kalakar Artist";

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">

      {/* COVER */}

      <div className="relative h-56 w-full overflow-hidden sm:h-64">

        {artist.coverImage ? (
          <Image
            src={artist.coverImage}
            alt={artistName}
            fill
            priority
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-r from-violet-700 via-fuchsia-600 to-indigo-700" />
        )}

        <div className="absolute inset-0 bg-black/25" />

      </div>

      <div className="relative px-6 pb-8 sm:px-10">

        {/* PROFILE IMAGE */}

        <div className="-mt-16 mb-5">

          <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-white bg-gradient-to-br from-violet-600 to-fuchsia-600 shadow-xl sm:h-36 sm:w-36">

            {artist.profileImage ? (
              <Image
                src={artist.profileImage}
                alt={artistName}
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-5xl font-black text-white">
                {artistName.charAt(0)}
              </div>
            )}

          </div>

        </div>

        <div className="flex flex-col gap-8 lg:flex-row lg:justify-between">

          {/* DETAILS */}

          <div>

            <div className="flex flex-wrap items-center gap-3">

              <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
                {artistName}
              </h1>

              {artist.verified && (
                <span className="flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
                  <BadgeCheck size={16} />
                  Verified
                </span>
              )}

            </div>

            <div className="mt-4 flex flex-wrap gap-3">

              <span className="rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
                {artist.category.name}
              </span>

              <span className="flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700">
                <MapPin size={16} />
                {artist.city}, {artist.state}
              </span>

            </div>

            <div className="mt-6 grid grid-cols-3 gap-5">

              <div>

                <p className="text-xs text-slate-500">
                  Rating
                </p>

                <div className="mt-1 flex items-center gap-1">

                  <Star
                    size={17}
                    className="fill-yellow-400 text-yellow-400"
                  />

                  <span className="font-bold">
                    {artist.rating.toFixed(1)}
                  </span>

                </div>

              </div>

              <div>

                <p className="text-xs text-slate-500">
                  Reviews
                </p>

                <p className="mt-1 font-bold">
                  {artist.totalReviews}
                </p>

              </div>

              <div>

                <p className="text-xs text-slate-500">
                  Starting
                </p>

                <div className="mt-1 flex items-center font-bold">

                  <IndianRupee size={16} />

                  {artist.price.toLocaleString()}

                </div>

              </div>

            </div>

          </div>

          {/* ACTIONS */}

          <div className="flex flex-col gap-3 lg:w-60">

            <FollowButton
              artistId={artist.id}
              initialFollowing={
              artist.followers.length > 0
            }
              initialFollowerCount={
              artist._count.followers
            }
            />

            <Link
              href={`/bookings/${artist.id}`}
              className="rounded-xl bg-gradient-to-r from-violet-700 to-fuchsia-600 px-6 py-3 text-center font-bold text-white shadow-lg transition hover:scale-105"
            >
              Book Now
            </Link>

            <button
              className="rounded-xl border border-slate-300 px-6 py-3 font-semibold transition hover:bg-slate-50"
            >
              <span className="flex justify-center gap-2">
                <Share2 size={18} />
                Share
              </span>
            </button>

            <button
              className="rounded-xl border border-slate-300 px-6 py-3 font-semibold transition hover:bg-slate-50"
            >
              <span className="flex justify-center gap-2">
                <Heart size={18} />
                Save
              </span>
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}