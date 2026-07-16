"use client";

import { Search, MapPin } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-2 flex flex-col md:flex-row items-center gap-2 max-w-3xl mt-10">

      <div className="flex items-center w-full px-4">
        <MapPin className="text-gray-400 mr-2" size={18} />

        <input
          type="text"
          placeholder="Enter City"
          className="w-full outline-none py-3"
        />
      </div>

      <div className="border-l h-8 hidden md:block"></div>

      <select
        className="w-full md:w-60 py-3 outline-none bg-white"
      >
        <option>All Categories</option>
        <option>Singers</option>
        <option>Dancers</option>
        <option>Musicians</option>
        <option>Photographers</option>
      </select>

      <button className="bg-purple-700 hover:bg-purple-800 transition text-white px-8 py-3 rounded-xl flex items-center gap-2">

        <Search size={18} />

        Search

      </button>

    </div>
  );
}