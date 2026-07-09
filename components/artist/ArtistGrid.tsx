import ArtistCard from "./ArtistCard";

interface Artist {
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
}

interface ArtistGridProps {
  artists: Artist[];
}

export default function ArtistGrid({
  artists,
}: ArtistGridProps) {
  if (artists.length === 0) {
    return (
      <div className="rounded-3xl bg-white p-12 text-center shadow-lg">
        <h2 className="text-2xl font-bold text-gray-800">
          No Artists Found
        </h2>

        <p className="mt-2 text-gray-500">
          We couldn't find any verified artists.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {artists.map((artist) => (
        <ArtistCard
          key={artist.id}
          artist={artist}
        />
      ))}
    </div>
  );
}