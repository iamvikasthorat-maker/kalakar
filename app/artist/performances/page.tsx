import { redirect } from "next/navigation";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import PerformanceUploader from "@/components/performances/PerformanceUploader";
import PerformanceGrid from "@/components/performances/PerformanceGrid";

import { syncCurrentUser } from "@/lib/services/user";
import { prisma } from "@/lib/prisma";
import { getArtistPerformances } from "@/lib/services/performance";

export default async function ArtistPerformancesPage() {
  const user = await syncCurrentUser();

  if (!user) {
    redirect("/sign-in");
  }

  const artist = await prisma.artist.findUnique({
    where: {
      userId: user.id,
    },
  });

  if (!artist) {
    redirect("/artist/profile");
  }

  const performances = await getArtistPerformances(
    artist.id
  );

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 py-10">
        <div className="mx-auto max-w-7xl px-6">

          <div className="rounded-3xl bg-white p-10 shadow-lg">

            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

              <div>

                <h1 className="text-4xl font-bold text-slate-900">
                  Performance Studio
                </h1>

                <p className="mt-3 text-slate-500">
                  Upload short performance videos to showcase your talent,
                  attract more customers, and appear in the Kalakar Performance
                  Feed.
                </p>

              </div>

              <PerformanceUploader />

            </div>

            <PerformanceGrid
              performances={performances}
            />

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}