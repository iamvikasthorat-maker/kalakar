"use client";

import { ChevronDown, Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import {
  SignInButton,
  SignUpButton,
  UserButton,
  useUser,
} from "@clerk/nextjs";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/#categories", label: "Categories", dropdown: true },
  { href: "/artists", label: "Artists" },
  { href: "/#how-it-works", label: "How It Works", dropdown: true },
  { href: "/#testimonials", label: "Reviews" },
];

export default function Navbar() {
  const { isSignedIn, isLoaded } = useUser();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-violet-100 bg-white/95 shadow-[0_4px_22px_rgba(44,24,91,0.06)] backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center gap-5 px-5 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 via-violet-600 to-indigo-700 text-2xl font-black text-white shadow-lg shadow-violet-200">
            K
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-xl font-extrabold tracking-tight text-slate-950">
              Kalakar.com
            </span>
            <span className="block text-[11px] font-medium text-slate-500">
              Find · Book · Celebrate
            </span>
          </span>
        </Link>

        <div className="hidden min-w-0 flex-1 items-center overflow-hidden rounded-xl border border-slate-200 bg-white lg:flex">
          <button className="flex h-11 shrink-0 items-center gap-2 border-r border-slate-200 px-4 text-xs font-medium text-slate-600 transition hover:bg-violet-50">
            All Categories
            <ChevronDown size={14} />
          </button>
          <input
            type="search"
            placeholder="Search artists, categories, or events…"
            className="h-11 min-w-0 flex-1 px-4 text-sm text-slate-700 outline-none placeholder:text-slate-400"
          />
          <button
            type="button"
            aria-label="Search artists"
            className="m-1 flex h-9 w-10 items-center justify-center rounded-lg bg-gradient-to-r from-violet-700 to-fuchsia-600 text-white transition hover:brightness-110"
          >
            <Search size={18} />
          </button>
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-3">
          <Link
            href="/artist/profile"
            className="hidden text-sm font-semibold text-slate-700 transition hover:text-violet-700 xl:block"
          >
            Become an Artist
          </Link>

          {!isLoaded ? null : isSignedIn ? (
            <UserButton />
          ) : (
            <div className="hidden items-center gap-3 sm:flex">
              <SignInButton>
                <button className="text-sm font-semibold text-slate-700 transition hover:text-violet-700">
                  Login
                </button>
              </SignInButton>
              <SignUpButton>
                <button className="rounded-lg bg-gradient-to-r from-violet-700 to-fuchsia-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-violet-200 transition hover:brightness-110">
                  Sign Up
                </button>
              </SignUpButton>
            </div>
          )}

          <button
            type="button"
            aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setIsMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <nav className="hidden border-t border-violet-50 lg:block">
        <div className="mx-auto flex h-11 max-w-7xl items-center gap-7 px-6">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-1 text-xs font-semibold text-slate-600 transition hover:text-violet-700"
            >
              {item.label}
              {item.dropdown && <ChevronDown size={13} />}
            </Link>
          ))}
        </div>
      </nav>

      {isMenuOpen && (
        <nav className="border-t border-violet-100 bg-white px-5 py-4 lg:hidden">
          <div className="grid gap-1">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-violet-50 hover:text-violet-700"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/artist/profile"
              onClick={() => setIsMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-violet-50 hover:text-violet-700"
            >
              Become an Artist
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
