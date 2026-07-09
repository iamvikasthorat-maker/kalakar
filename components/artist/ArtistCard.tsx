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
    <div className="group overflow-hidden rounded-3xl bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      {/* Artist Image */}
      <div className="relative overflow-hidden">
        <Image
          src={artist.user.imageUrl || "/images/artists/artist1.jpg"}
          alt={artist.user.name || "Artist"}
          width={500}
          height={350}
          className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {artist.verified && (
          <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white px-3 py-1 text-sm font-medium shadow-lg">
            <BadgeCheck size={16} className="text-blue-600" />
            Verified
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h2 className="text-xl font-bold text-gray-900">
          {artist.user.name}
        </h2>

        <p className="mt-1 text-purple-600">
          {artist.category.name}
        </p>

        <div className="mt-3 flex items-center text-gray-500">
          <MapPin size={16} className="mr-2" />
          {artist.city}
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

        <Link
          href={`/artists/${artist.id}`}
          className="mt-6 block rounded-xl bg-purple-700 py-3 text-center font-semibold text-white transition hover:bg-purple-800"
        >
          View Profile
        </Link>
      </div>
    </div>
  );
}