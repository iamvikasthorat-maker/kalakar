"use client";

import { useMemo, useState } from "react";

import ArtistActions from "./ArtistActions";
import ArtistDetailsModal from "./ArtistDetailsModal";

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
  artists: Artist[];
}

export default function ArtistsTable({
  artists,
}: Props) {
  const [search, setSearch] = useState("");
  const [selectedArtist, setSelectedArtist] =
    useState<Artist | null>(null);
  const [open, setOpen] = useState(false);

  const filteredArtists = useMemo(() => {
    const q = search.toLowerCase();

    return artists.filter((artist) => {
      return (
        (artist.stageName ?? "")
          .toLowerCase()
          .includes(q) ||
        (artist.user.name ?? "")
          .toLowerCase()
          .includes(q) ||
        artist.category.name
          .toLowerCase()
          .includes(q) ||
        artist.city
          .toLowerCase()
          .includes(q)
      );
    });
  }, [artists, search]);

  function handleView(artist: Artist) {
    setSelectedArtist(artist);
    setOpen(true);
  }

  return (
    <div className="space-y-6">

      <div className="rounded-2xl bg-white p-5 shadow">

        <input
          type="text"
          placeholder="Search artist, category or city..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full rounded-xl border px-4 py-3"
        />

      </div>

      <div className="overflow-hidden rounded-2xl bg-white shadow">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="px-6 py-4 text-left">
                Artist
              </th>

              <th className="px-6 py-4 text-left">
                Category
              </th>

              <th className="px-6 py-4 text-left">
                City
              </th>

              <th className="px-6 py-4 text-left">
                Rating
              </th>

              <th className="px-6 py-4 text-left">
                Verified
              </th>

              <th className="px-6 py-4 text-left">
                Featured
              </th>

              <th className="px-6 py-4 text-left">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredArtists.length === 0 ? (

              <tr>

                <td
                  colSpan={7}
                  className="py-10 text-center text-slate-500"
                >
                  No artists found.
                </td>

              </tr>

            ) : (

              filteredArtists.map((artist) => (

                <tr
                  key={artist.id}
                  className="border-t hover:bg-slate-50"
                >

                  <td className="px-6 py-4 font-medium">
                    {artist.stageName ??
                      artist.user.name ??
                      "Unnamed Artist"}
                  </td>

                  <td className="px-6 py-4">
                    {artist.category.name}
                  </td>

                  <td className="px-6 py-4">
                    {artist.city}
                  </td>

                  <td className="px-6 py-4">
                    ⭐ {artist.rating.toFixed(1)}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-sm ${
                        artist.verified
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {artist.verified
                        ? "Verified"
                        : "Pending"}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-sm ${
                        artist.featured
                          ? "bg-amber-100 text-amber-700"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {artist.featured
                        ? "Featured"
                        : "No"}
                    </span>
                  </td>

                  <td className="px-6 py-4">

                    <div className="flex gap-2">

                      <button
                        onClick={() =>
                          handleView(artist)
                        }
                        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                      >
                        View
                      </button>

                      <ArtistActions
                        artistId={artist.id}
                        verified={artist.verified}
                        featured={artist.featured}
                      />

                    </div>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

      <ArtistDetailsModal
        artist={selectedArtist}
        open={open}
        onClose={() => setOpen(false)}
      />

    </div>
  );
}