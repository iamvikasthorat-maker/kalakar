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

export default function PerformanceArtistRow({
  artist,
}: Props) {
  const artistName =
    artist.stageName ??
    artist.user.name ??
    "Artist";

  return (
    <div className="drop-shadow-[0_3px_8px_rgba(0,0,0,0.8)]">

      <div className="flex items-center gap-4">

        <Link href={`/artists/${artist.id}`}>

          <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-white">

            {artist.profileImage ? (
              <Image
                src={artist.profileImage}
                alt={artistName}
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-violet-600 text-2xl font-bold text-white">
                {artistName.charAt(0)}
              </div>
            )}

          </div>

        </Link>

        <div>

          <Link
            href={`/artists/${artist.id}`}
            className="flex items-center gap-2 transition hover:opacity-80"
          >
            <h3 className="text-xl font-bold text-white">
              {artistName}
            </h3>

            {artist.verified && (
              <BadgeCheck
                size={18}
                className="text-sky-400"
              />
            )}
          </Link>

          <div className="mt-1 flex items-center gap-3 text-sm text-slate-200">

            <span>{artist.category.name}</span>

            <span className="flex items-center gap-1">
              <MapPin size={14} />
              {artist.city}
            </span>

          </div>

          <div className="mt-3">

            <FollowButton
              artistId={artist.id}
              initialFollowing={artist.following}
              initialFollowerCount={artist.followerCount}
              showFollowerCount={false}
            />

          </div>

        </div>

      </div>

    </div>
  );
}