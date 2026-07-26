"use client";

import { Search } from "lucide-react";

export default function GalleryToolbar() {
  return (
    <div className="mb-6 flex flex-col gap-4 rounded-2xl border bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">

      <div>
        <h3 className="text-lg font-semibold">
          Gallery Library
        </h3>

        <p className="text-sm text-slate-500">
          Manage your photos and videos.
        </p>
      </div>

      <div className="relative w-full md:w-80">

        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="text"
          placeholder="Search media..."
          className="w-full rounded-xl border py-3 pl-10 pr-4 outline-none transition focus:border-indigo-500"
        />

      </div>

    </div>
  );
}