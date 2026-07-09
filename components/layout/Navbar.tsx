"use client";

import { Search, ChevronDown } from "lucide-react";
import Link from "next/link";
import {
  UserButton,
  SignInButton,
  SignUpButton,
  useUser,
} from "@clerk/nextjs";

export default function Navbar() {
  const { isSignedIn, isLoaded } = useUser();

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-2xl font-bold text-white">
            K
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Kalakar.com
            </h1>

            <p className="text-xs text-gray-500">
              Find • Book • Celebrate
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="hidden w-[520px] items-center rounded-xl border md:flex">
          <button className="flex items-center gap-2 border-r px-5 py-3 text-gray-600">
            All Categories
            <ChevronDown size={16} />
          </button>

          <input
            type="text"
            placeholder="Search artists, categories..."
            className="flex-1 px-4 outline-none"
          />

          <button className="rounded-r-xl bg-purple-700 p-4 text-white">
            <Search size={20} />
          </button>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <button className="hidden text-gray-700 hover:text-purple-700 md:block">
            Become an Artist 
            <Link
               href="/artists"
                className="hidden text-gray-700 hover:text-purple-700 md:block"
>
                  Artists
            </Link>
          </button>

          {!isLoaded ? null : isSignedIn ? (
            <UserButton />
          ) : (
            <>
              <SignInButton />

              <SignUpButton />
            </>
          )}
        </div>
      </div>
    </header>
  );
}