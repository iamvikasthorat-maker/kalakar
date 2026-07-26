import { notFound } from "next/navigation";
import Image from "next/image";
import BookingHeader from "@/components/booking/BookingHeader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BookingForm from "@/components/booking/BookingForm";

import { prisma } from "@/lib/prisma";

interface PageProps {
  params: Promise<{
    artistId: string;
  }>;
}

export default async function BookingPage({ params }: PageProps) {
  const { artistId } = await params;

  const artist = await prisma.artist.findUnique({
    where: {
      id: artistId,
    },
    include: {
      user: true,
      category: true,
    },
  });

  if (!artist) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="bg-gray-50 min-h-screen py-10">
        <div className="max-w-7xl mx-auto px-6">
          <BookingHeader />

          <div className="grid lg:grid-cols-3 gap-8">

            {/* Artist Card */}

            <div className="bg-white rounded-3xl shadow-lg p-6 h-fit">

              <div className="relative w-36 h-36 mx-auto rounded-full overflow-hidden">

                <Image
                  src={artist.profileImage || "/images/default-avatar.png"}
                  alt={artist.stageName || artist.user.name || "Artist"}
                  fill
                  className="object-cover"
                />

              </div>

              <h1 className="text-2xl font-bold text-center mt-6">
                {artist.stageName || artist.user.name}
              </h1>

              <p className="text-center text-gray-500 mt-2">
                {artist.category.name}
              </p>

              <div className="mt-8 space-y-4">

                <div className="flex justify-between">
                  <span>City</span>
                  <span className="font-medium">{artist.city}</span>
                </div>

                <div className="flex justify-between">
                  <span>Experience</span>
                  <span className="font-medium">
                    {artist.experience} Years
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Starting Price</span>
                  <span className="font-bold text-purple-600">
                    ₹{artist.price}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Rating</span>
                  <span>
                    ⭐ {artist.rating}
                  </span>
                </div>

              </div>

            </div>

            {/* Booking Form */}

            <div className="lg:col-span-2">

              <BookingForm
                    artistId={artist.id}
                    artistName={artist.stageName || artist.user.name || "Artist"}
                    artistCategory={artist.category.name}
                    artistCity={artist.city}
                    artistPrice={artist.price}
                />

            </div>

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}