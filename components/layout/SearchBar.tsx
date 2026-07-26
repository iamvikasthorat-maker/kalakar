import { ChevronDown, MapPin, Search } from "lucide-react";
import Link from "next/link";

export default function SearchBar() {
  return (
    <div className="mt-8 grid max-w-2xl gap-2 rounded-2xl bg-white p-2 shadow-2xl shadow-black/25 sm:grid-cols-[1fr_1fr_auto]">
      <label className="flex min-w-0 items-center gap-2 rounded-xl px-3 py-2.5 text-slate-500 sm:border-r sm:border-slate-200">
        <MapPin size={18} className="shrink-0 text-violet-600" />
        <input
          type="text"
          placeholder="Enter your city"
          className="min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
        />
      </label>
      <button className="flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-600 transition hover:bg-violet-50">
        All Categories
        <ChevronDown size={16} className="text-slate-400" />
      </button>
      <Link
        href="/artists"
        className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-700 to-fuchsia-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet-300 transition hover:brightness-110"
      >
        <Search size={17} />
        Search Artists
      </Link>
    </div>
  );
}
