import ArtistCard from "@/components/artist/ArtistCard";

interface Props {
  artists: any[];
}

export default function SimilarArtistsSection({
  artists,
}: Props) {
  if (artists.length === 0) return null;

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-bold text-slate-900">
        Similar Artists
      </h2>

      <p className="mt-2 text-slate-500">
        You may also like these artists.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {artists.map((artist) => (
          <ArtistCard
            key={artist.id}
            artist={artist}
          />
        ))}
      </div>
    </section>
  );
}