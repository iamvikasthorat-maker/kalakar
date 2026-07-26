import Link from "next/link";
import {
  BadgeCheck,
  IndianRupee,
  MessageCircle,
  Star,
} from "lucide-react";

interface BookingCardProps {
  artist: {
    id: string;
    price: number;
    rating: number;
    totalReviews: number;
    verified: boolean;
  };
}

export default function BookingCard({
  artist,
}: BookingCardProps) {
  return (
    <aside className="sticky top-24 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">

      <p className="text-sm text-slate-500">
        Starting From
      </p>

      <div className="mt-2 flex items-center text-4xl font-extrabold text-violet-700">
        <IndianRupee size={30} />
        {artist.price.toLocaleString()}
      </div>

      <div className="mt-5 flex items-center gap-2">
        <Star
          size={18}
          className="fill-yellow-400 text-yellow-400"
        />

        <span className="font-semibold">
          {artist.rating.toFixed(1)}
        </span>

        <span className="text-slate-500">
          ({artist.totalReviews} Reviews)
        </span>
      </div>

      {artist.verified && (
        <div className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-emerald-700">
          <BadgeCheck size={18} />
          <span className="font-medium">
            Verified Artist
          </span>
        </div>
      )}

      <Link
        href={`/bookings/${artist.id}`}
        className="mt-8 block rounded-xl bg-gradient-to-r from-violet-700 to-fuchsia-600 py-4 text-center font-bold text-white transition hover:scale-[1.02]"
      >
        Book Now
      </Link>

      <button
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 py-4 font-semibold transition hover:bg-slate-50"
      >
        <MessageCircle size={18} />
        Chat Artist
      </button>

      <div className="mt-8 border-t pt-6">
        <p className="text-sm text-slate-500">
          Why book with Kalakar?
        </p>

        <ul className="mt-3 space-y-2 text-sm text-slate-600">
          <li>✔ Verified artists</li>
          <li>✔ Secure online payments</li>
          <li>✔ Trusted booking process</li>
          <li>✔ Customer support</li>
        </ul>
      </div>
    </aside>
  );
}