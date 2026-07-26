import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, MapPin, Star } from "lucide-react";

interface ArtistCardProps {
  artist: {
    id: string;
    city: string;
    price: number;
    rating: number;
    verified: boolean;
    user: {
      name: string | null;
      imageUrl: string | null;
    };
    category: {
      name: string;
    };
  };
}

export default function ArtistCard({ artist }: ArtistCardProps) {
  return (
    <div className="group flex h-full min-h-[30rem] flex-col overflow-hidden rounded-3xl bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      {/* Artist Image */}
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden">
        <Image
          src={artist.user.imageUrl || "/images/artists/artist1.jpg"}
          alt={artist.user.name || "Artist"}
          fill
          sizes="(min-width: 1280px) 18rem, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {artist.verified && (
          <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white px-3 py-1 text-sm font-medium shadow-lg">
            <BadgeCheck size={16} className="text-blue-600" />
            Verified
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h2 className="truncate text-xl font-bold text-gray-900">
          {artist.user.name}
        </h2>

        <p className="mt-1 truncate text-purple-600">
          {artist.category.name}
        </p>

        <div className="mt-3 flex min-w-0 items-center text-gray-500">
          <MapPin size={16} className="mr-2 shrink-0" />
          <span className="truncate">{artist.city}</span>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-2xl font-bold text-purple-700">
            ₹{artist.price.toLocaleString("en-IN")}
          </span>

          <div className="flex items-center gap-1 rounded-full bg-yellow-100 px-3 py-1">
            <Star
              size={15}
              className="fill-yellow-500 text-yellow-500"
            />
            <span className="font-semibold">
              {artist.rating.toFixed(1)}
            </span>
          </div>
        </div>

        <div className="mt-auto pt-6">
          <Link
            href={`/artists/${artist.id}`}
            className="block rounded-xl bg-purple-700 py-3 text-center font-semibold text-white transition hover:bg-purple-800"
          >
            View Profile
          </Link>
        </div>
      </div>
    </div>
  );
}
