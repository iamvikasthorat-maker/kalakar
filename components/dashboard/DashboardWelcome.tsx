"use client";

import Link from "next/link";
import {
  ArrowRight,
  CalendarPlus,
  ImagePlus,
  UserCircle2,
  BadgeCheck,
  TrendingUp,
} from "lucide-react";

interface DashboardWelcomeProps {
  name: string;
  profileCompletion: number;
  bookingGrowth?: number;
  newFollowers?: number;
  verified?: boolean;
}

export default function DashboardWelcome({
  name,
  profileCompletion,
  bookingGrowth = 0,
  newFollowers = 0,
  verified = false,
}: DashboardWelcomeProps) {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 p-8 text-white shadow-xl">
      {/* Background Glow */}
      <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-24 left-20 h-72 w-72 rounded-full bg-white/5 blur-3xl" />

      <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        {/* Left */}
        <div className="max-w-2xl">
          {verified && (
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium backdrop-blur">
              <BadgeCheck className="h-4 w-4" />
              Verified Artist
            </div>
          )}

          <h1 className="text-4xl font-bold leading-tight">
            Welcome back,
            <br />
            <span className="text-indigo-100">
              {name || "Artist"} 👋
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-indigo-100">
            Manage your bookings, update your profile, upload your latest
            work, and grow your artist business from one place.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/artist/bookings"
              className="flex items-center gap-2 rounded-2xl bg-white px-6 py-3 font-semibold text-indigo-700 transition hover:scale-105"
            >
              <CalendarPlus className="h-5 w-5" />
              View Bookings
            </Link>

            <Link
              href="/artist/gallery"
              className="flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3 font-semibold backdrop-blur transition hover:bg-white/20"
            >
              <ImagePlus className="h-5 w-5" />
              Upload Gallery
            </Link>
          </div>
        </div>

        {/* Right */}
        <div className="w-full max-w-sm rounded-3xl bg-white/10 p-6 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">
              Profile Completion
            </h3>

            <span className="text-3xl font-bold">
              {profileCompletion}%
            </span>
          </div>

          <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-white transition-all duration-700"
              style={{
                width: `${profileCompletion}%`,
              }}
            />
          </div>

          <p className="mt-4 text-sm text-indigo-100">
            Complete your profile to improve visibility and receive more
            booking requests.
          </p>

          <Link
            href="/artist/profile"
            className="mt-6 inline-flex items-center gap-2 font-semibold"
          >
            Complete Profile
            <ArrowRight className="h-4 w-4" />
          </Link>

          <div className="mt-8 rounded-2xl bg-white/10 p-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-10 w-10 rounded-xl bg-white/20 p-2" />

              <div>
                <p className="text-sm text-indigo-100">
                  Booking Growth
                </p>

                <h4 className="text-xl font-bold">
                  {bookingGrowth > 0 ? "+" : ""}
                  {bookingGrowth}%
                </h4>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-2xl bg-white/10 p-4">
            <div className="flex items-center gap-3">
              <UserCircle2 className="h-10 w-10 rounded-xl bg-white/20 p-2" />

              <div>
                <p className="text-sm text-indigo-100">
                  New Followers
                </p>

                <h4 className="text-xl font-bold">
                  {newFollowers}
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}