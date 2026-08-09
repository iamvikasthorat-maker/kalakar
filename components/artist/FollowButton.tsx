"use client";

import { useState } from "react";

interface Props {
  artistId: string;

  initialFollowing?: boolean;
  initialFollowerCount?: number;

  showFollowerCount?: boolean;

  className?: string;
}

export default function FollowButton({
  artistId,

  initialFollowing = false,
  initialFollowerCount = 0,

  showFollowerCount = true,

  className = "",
}: Props) {
  const [following, setFollowing] =
    useState(initialFollowing);

  const [followers, setFollowers] =
    useState(initialFollowerCount);

  const [loading, setLoading] =
    useState(false);

  async function toggleFollow() {
    if (loading) return;

    try {
      setLoading(true);

      const response = await fetch(
        `/api/artists/${artistId}/follow`,
        {
          method: "POST",
        }
      );

      if (!response.ok) {
        throw new Error(
          "Failed to update follow status."
        );
      }

      const data = await response.json();

      setFollowing(data.following);
      setFollowers(data.followerCount);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className={`flex items-center gap-3 ${className}`}
    >
      <button
        onClick={toggleFollow}
        disabled={loading}
        className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-200 disabled:opacity-60 ${
          following
          ? "bg-white/20 text-white backdrop-blur hover:bg-white/30 border border-white/20"
          : "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg hover:scale-105"
        }`}
      >
        {loading
          ? "..."
          : following
          ? "Following"
          : "+ Follow"}
      </button>

      {showFollowerCount && (
        <span className="text-sm text-slate-500">
          {followers} follower
          {followers === 1 ? "" : "s"}
        </span>
      )}
    </div>
  );
}