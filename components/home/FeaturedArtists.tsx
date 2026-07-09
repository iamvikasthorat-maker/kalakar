import Image from "next/image";
import Link from "next/link";
import { MapPin, Star, BadgeCheck } from "lucide-react";
import { getFeaturedArtists } from "@/lib/services/artist.service";

export default async function FeaturedArtists() {
  const artists = await getFeaturedArtists();

  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-12 text-center text-4xl font-bold">
          Featured Artists
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {artists.map((artist) => (
            <div
              key={artist.id}
              className="overflow-hidden rounded-2xl bg-white shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"
            >
              <Image
                src={artist.user.imageUrl || "/images/artists/artist1.jpg"}
                alt={artist.user.name || "Artist"}
                width={400}
                height={300}
                className="h-64 w-full object-cover"
              />

              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold">
                    {artist.user.name}
                  </h3>

                  {artist.verified && (
                    <BadgeCheck
                      className="text-blue-600"
                      size={20}
                    />
                  )}
                </div>

                <p className="text-purple-600">
                  {artist.category.name}
                </p>

                <div className="mt-2 flex items-center gap-2 text-gray-500">
                  <MapPin size={16} />
                  {artist.city}
                </div>

                <div className="mt-2 text-sm text-gray-500">
                  {artist.experience} Years Experience
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="font-bold text-purple-700">
                    ₹{artist.price.toLocaleString()}
                  </span>

                  <div className="flex items-center gap-1">
                    <Star
                      size={16}
                      className="fill-yellow-400 text-yellow-400"
                    />
                    {artist.rating}
                  </div>
                </div>

                <Link
                  href={`/artists/${artist.id}`}
                  className="mt-5 block rounded-xl bg-purple-700 py-3 text-center text-white transition hover:bg-purple-800"
                >
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/artists"
            className="rounded-xl bg-purple-700 px-8 py-4 text-white transition hover:bg-purple-800"
          >
            View All Artists
          </Link>
        </div>
      </div>
    </section>
  );
}