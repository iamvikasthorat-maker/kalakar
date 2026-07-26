import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, MapPin, Star } from "lucide-react";
import { getFeaturedArtists } from "@/lib/services/artist.service";

export default async function FeaturedArtists() {
  const artists = await getFeaturedArtists();

  return (
    <section id="featured-artists" className="bg-[#f8f7fc] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-violet-700">Chosen for your event</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">Featured Artists</h2>
          </div>
          <Link href="/artists" className="text-sm font-bold text-violet-700 transition hover:text-fuchsia-600">
            View all artists →
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {artists.map((artist) => (
            <article key={artist.id} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="relative aspect-[4/3] overflow-hidden bg-violet-100">
                <Image
                  src={artist.user.imageUrl || "/images/artists/artist1.jpg"}
                  alt={artist.user.name || "Artist"}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                {artist.verified && (
                  <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/95 px-2 py-1 text-[10px] font-bold text-violet-700 shadow-sm">
                    <BadgeCheck size={14} /> Verified
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-extrabold text-slate-900">{artist.user.name || "Artist"}</h3>
                    <p className="mt-0.5 truncate text-xs font-semibold text-violet-700">{artist.category.name}</p>
                  </div>
                  <span className="flex shrink-0 items-center gap-1 text-xs font-bold text-amber-600">
                    <Star size={14} className="fill-amber-400 text-amber-400" />
                    {artist.rating.toFixed(1)}
                  </span>
                </div>
                <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
                  <MapPin size={14} className="text-fuchsia-500" />
                  {artist.city}
                </p>
                <div className="mt-5 flex items-end justify-between gap-3 border-t border-slate-100 pt-4">
                  <span className="text-base font-black text-slate-900">₹{artist.price.toLocaleString("en-IN")}</span>
                  <span className="text-[10px] text-slate-500">onwards</span>
                </div>
                <Link
                  href={`/bookings/${artist.id}`}
                  className="mt-4 rounded-xl bg-gradient-to-r from-violet-700 to-fuchsia-600 py-2.5 text-center text-sm font-bold text-white transition hover:brightness-110"
                >
                  Book now
                </Link>
              </div>
            </article>
          ))}
        </div>

        {artists.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-violet-200 bg-white p-8 text-center text-slate-500">
            Featured artists will appear here soon.
          </div>
        )}
      </div>
    </section>
  );
}
