"use client";

import { useRouter } from "next/navigation";

interface Props {
  artistId: string;
  verified: boolean;
  featured: boolean;
}

export default function ArtistActions({
  artistId,
  verified,
  featured,
}: Props) {
  const router = useRouter();

  async function updateArtist(
    newVerified: boolean,
    newFeatured: boolean
  ) {
    await fetch("/api/admin/artists/update", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        artistId,
        verified: newVerified,
        featured: newFeatured,
      }),
    });

    router.refresh();
  }

  return (
    <div className="flex gap-2">
      <button
        onClick={() =>
          updateArtist(!verified, featured)
        }
        className={`rounded-lg px-3 py-2 text-white ${
          verified
            ? "bg-red-500"
            : "bg-green-600"
        }`}
      >
        {verified ? "Unverify" : "Verify"}
      </button>

      <button
        onClick={() =>
          updateArtist(
            verified,
            !featured
          )
        }
        className={`rounded-lg px-3 py-2 text-white ${
          featured
            ? "bg-amber-500"
            : "bg-indigo-600"
        }`}
      >
        {featured
          ? "Remove Feature"
          : "Feature"}
      </button>
    </div>
  );
}