import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { prisma } from "@/lib/prisma";
import AdminLayout from "@/components/admin/AdminLayout";
import ArtistActions from "@/components/admin/ArtistActions";

import { getAllArtists } from "@/lib/services/admin-artist";

export default async function AdminArtistsPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const admin = await prisma.user.findUnique({
    where: {
      clerkId: userId,
    },
  });

  if (!admin || admin.role !== "ADMIN") {
    redirect("/");
  }

  const artists = await getAllArtists();

  return (
    <AdminLayout>
      <div className="space-y-8">

        {/* Header */}

        <div>
          <h1 className="text-4xl font-bold">
            Artist Management
          </h1>

          <p className="mt-2 text-slate-500">
            Manage all artists registered on Kalakar.
          </p>
        </div>

        {/* Table */}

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

              {artists.length === 0 ? (

                <tr>

                  <td
                    colSpan={7}
                    className="py-10 text-center text-slate-500"
                  >
                    No artists found.
                  </td>

                </tr>

              ) : (

                artists.map((artist) => (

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

                      {artist.verified ? (
                        <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                          Verified
                        </span>
                      ) : (
                        <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-700">
                          Not Verified
                        </span>
                      )}

                    </td>

                    <td className="px-6 py-4">

                      {artist.featured ? (
                        <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-700">
                          Featured
                        </span>
                      ) : (
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                          No
                        </span>
                      )}

                    </td>

                    <td className="px-6 py-4">

                      <ArtistActions
                        artistId={artist.id}
                        verified={artist.verified}
                        featured={artist.featured}
                      />

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>
    </AdminLayout>
  );
}