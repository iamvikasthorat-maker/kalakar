import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import PerformanceFeed from "@/components/performances/PerformanceFeed";

import { getPublicPerformances } from "@/lib/services/performance.service";

export default async function PerformancesPage() {
  const performances = await getPublicPerformances();

  return (
    <>
      <Navbar />

      <main className="bg-black">

        {performances.length === 0 ? (

          <div className="flex min-h-screen items-center justify-center">

            <div className="rounded-3xl bg-white p-12 text-center shadow-xl">

              <h1 className="text-3xl font-bold">
                No Performances Yet
              </h1>

              <p className="mt-3 text-slate-500">
                Artists will appear here after uploading videos.
              </p>

            </div>

          </div>

        ) : (

          <PerformanceFeed
            performances={performances}
          />

        )}

      </main>

      <Footer />
    </>
  );
}