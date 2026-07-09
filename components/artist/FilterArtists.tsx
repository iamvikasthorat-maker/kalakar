"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

interface Props {
  categories: string[];
  cities: string[];
}

export default function SearchFilters({
  categories,
  cities,
}: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  const handleFilter = (
    key: string,
    value: string
  ) => {
    const params = new URLSearchParams(searchParams.toString());

    if (!value || value === "All") {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    router.push(`/artists?${params.toString()}`);
  };

  const handleSearch = () => {
    const params = new URLSearchParams(searchParams.toString());

    if (search) {
      params.set("search", search);
    } else {
      params.delete("search");
    }

    router.push(`/artists?${params.toString()}`);
  };

  return (
    <div className="mb-10 grid gap-4 md:grid-cols-4">
      {/* Search */}
      <input
        type="text"
        placeholder="Search artists..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSearch();
          }
        }}
        className="rounded-lg border border-gray-300 p-3 focus:border-purple-500 focus:outline-none"
      />

      {/* Category */}
      <select
        defaultValue={searchParams.get("category") || "All"}
        onChange={(e) =>
          handleFilter("category", e.target.value)
        }
        className="rounded-lg border border-gray-300 p-3"
      >
        <option>All</option>

        {categories.map((category) => (
          <option key={category}>
            {category}
          </option>
        ))}
      </select>

      {/* City */}
      <select
        defaultValue={searchParams.get("city") || "All"}
        onChange={(e) =>
          handleFilter("city", e.target.value)
        }
        className="rounded-lg border border-gray-300 p-3"
      >
        <option>All</option>

        {cities.map((city) => (
          <option key={city}>
            {city}
          </option>
        ))}
      </select>

      {/* Search Button */}
      <button
        onClick={handleSearch}
        className="rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700"
      >
        Search
      </button>
    </div>
  );
}