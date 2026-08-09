"use client";

import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, MapPin } from "lucide-react";

import FollowButton from "@/components/artist/FollowButton";

interface Props {
  artist: {
    id: string;
    stageName: string | null;
    verified: boolean;
    city: string;
    profileImage: string | null;

    category: {
      name: string;
    };

    user: {
      name: string | null;
    };

    following?: boolean;
    followerCount?: number;
  };
}

export default function PerformanceArtistCard({
  artist,
}: Props) {
  const artistName =
    artist.stageName ??
    artist.user.name ??
    "Artist";

  return (
    <div className="mb-6 flex items-center justify-between gap-6 rounded-2xl bg-black/30 p-3 backdrop-blur-md">

      <div className="flex min-w-0 items-center gap-4">

        <Link href={`/artists/${artist.id}`}>
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-white">

            {artist.profileImage ? (
              <Image
                src={artist.profileImage}
                alt={artistName}
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-violet-600 text-xl font-bold text-white">
                {artistName.charAt(0)}
              </div>
            )}

          </div>
        </Link>

        <div className="min-w-0">

          <Link
            href={`/artists/${artist.id}`}
            className="flex items-center gap-2"
          >
            <h3 className="truncate text-lg font-bold text-white">
              {artistName}
            </h3>

            {artist.verified && (
              <BadgeCheck
                size={18}
                className="shrink-0 text-sky-400"
              />
            )}
          </Link>

          <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-slate-200">

            <span>{artist.category.name}</span>

            <span className="flex items-center gap-1">
              <MapPin size={14} />
              {artist.city}
            </span>

          </div>

        </div>

      </div>

      <div className="shrink-0">
        <FollowButton
          artistId={artist.id}
          initialFollowing={artist.following}
          initialFollowerCount={artist.followerCount}
          showFollowerCount={false}
        />
      </div>

    </div>
  );
}