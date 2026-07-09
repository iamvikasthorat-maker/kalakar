"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

interface SearchFiltersProps {
  categories: string[];
  cities: string[];
}

export default function SearchFilters({
  categories,
  cities,
}: SearchFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  const updateParam = (key: string, value: string) => {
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

    if (search.trim()) {
      params.set("search", search.trim());
    } else {
      params.delete("search");
    }

    router.push(`/artists?${params.toString()}`);
  };

  return (
    <div className="mb-10 grid gap-4 md:grid-cols-6">
      {/* Search */}
      <input
        type="text"
        placeholder="Search artist..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSearch();
          }
        }}
        className="rounded-lg border p-3"
      />

      {/* Category */}
      <select
        defaultValue={searchParams.get("category") || "All"}
        onChange={(e) =>
          updateParam("category", e.target.value)
        }
        className="rounded-lg border p-3"
      >
        <option value="All">All Categories</option>

        {categories.map((category) => (
          <option
            key={category}
            value={category}
          >
            {category}
          </option>
        ))}
      </select>

      {/* City */}
      <select
        defaultValue={searchParams.get("city") || "All"}
        onChange={(e) =>
          updateParam("city", e.target.value)
        }
        className="rounded-lg border p-3"
      >
        <option value="All">All Cities</option>

        {cities.map((city) => (
          <option
            key={city}
            value={city}
          >
            {city}
          </option>
        ))}
      </select>

      {/* Price */}
      <select
        defaultValue={searchParams.get("price") || "All"}
        onChange={(e) =>
          updateParam("price", e.target.value)
        }
        className="rounded-lg border p-3"
      >
        <option value="All">Any Price</option>
        <option value="5000">Up to ₹5,000</option>
        <option value="10000">Up to ₹10,000</option>
        <option value="25000">Up to ₹25,000</option>
        <option value="50000">Up to ₹50,000</option>
        <option value="100000">Up to ₹1,00,000</option>
      </select>

      {/* Sort */}
      <select
        defaultValue={searchParams.get("sort") || "rating"}
        onChange={(e) =>
          updateParam("sort", e.target.value)
        }
        className="rounded-lg border p-3"
      >
        <option value="rating">
          Highest Rated
        </option>
        <option value="priceLow">
          Price: Low to High
        </option>
        <option value="priceHigh">
          Price: High to Low
        </option>
      </select>

      {/* Search Button */}
      <button
        onClick={handleSearch}
        className="rounded-lg bg-purple-600 px-5 py-3 font-semibold text-white transition hover:bg-purple-700"
      >
        Search
      </button>
    </div>
  );
}