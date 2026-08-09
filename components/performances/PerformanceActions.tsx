"use client";

import { useState } from "react";
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
} from "lucide-react";

import PerformanceComments from "./PerformanceComments";

interface Props {
  performanceId: string;
  views?: number;

  likeCount?: number;
  liked?: boolean;

  saved?: boolean;
  saveCount?: number;
}

export default function PerformanceActions({
  performanceId,
  views = 0,

  likeCount = 0,
  liked = false,

  saved = false,
  saveCount = 0,
}: Props) {
  const [isLiked, setIsLiked] = useState(liked);
  const [likes, setLikes] = useState(likeCount);
  const [likeLoading, setLikeLoading] =
    useState(false);

  const [isSaved, setIsSaved] =
    useState(saved);

  const [saves, setSaves] =
    useState(saveCount);

  const [saveLoading, setSaveLoading] =
    useState(false);

  const [commentsOpen, setCommentsOpen] =
    useState(false);

  async function toggleLike() {
    if (likeLoading) return;

    try {
      setLikeLoading(true);

      const response = await fetch(
        `/api/performances/${performanceId}/like`,
        {
          method: "POST",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update like.");
      }

      const data = await response.json();

      setIsLiked(data.liked);
      setLikes(data.likeCount);

    } catch (error) {
      console.error(error);

    } finally {
      setLikeLoading(false);
    }
  }

  async function toggleSave() {
    if (saveLoading) return;

    try {
      setSaveLoading(true);

      const response = await fetch(
        `/api/performances/${performanceId}/save`,
        {
          method: "POST",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update save.");
      }

      const data = await response.json();

      setIsSaved(data.saved);
      setSaves(data.saveCount);

    } catch (error) {
      console.error(error);

    } finally {
      setSaveLoading(false);
    }
  }

  return (
    <>
      <div className="absolute right-5 bottom-28 flex flex-col items-center gap-6 text-white">

        {/* LIKE */}

        <button
          onClick={toggleLike}
          disabled={likeLoading}
          className="flex flex-col items-center transition hover:scale-110 disabled:opacity-60"
        >
          <Heart
            size={32}
            className={
              isLiked
                ? "fill-red-500 text-red-500"
                : "text-white"
            }
          />

          <span className="text-sm font-semibold">
            {likes}
          </span>
        </button>

        {/* COMMENTS */}

        <button
          onClick={() =>
            setCommentsOpen(true)
          }
          className="flex flex-col items-center transition hover:scale-110"
        >
          <MessageCircle size={32} />

          <span className="text-sm font-semibold">
            Comment
          </span>
        </button>

        {/* SHARE */}

        <button className="flex flex-col items-center transition hover:scale-110">
          <Share2 size={32} />

          <span className="text-sm font-semibold">
            Share
          </span>
        </button>

        {/* SAVE */}

        <button
          onClick={toggleSave}
          disabled={saveLoading}
          className="flex flex-col items-center transition hover:scale-110 disabled:opacity-60"
        >
          <Bookmark
            size={32}
            className={
              isSaved
                ? "fill-yellow-400 text-yellow-400"
                : "text-white"
            }
          />

          <span className="text-sm font-semibold">
            {saves}
          </span>
        </button>

        {/* VIEWS */}

        <div className="rounded-full bg-white/10 px-3 py-2 text-xs backdrop-blur">
          👁 {views}
        </div>

      </div>

      <PerformanceComments
        performanceId={performanceId}
        open={commentsOpen}
        onClose={() =>
          setCommentsOpen(false)
        }
      />
    </>
  );
}