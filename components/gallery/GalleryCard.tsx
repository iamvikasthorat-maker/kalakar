"use client";
import SetCoverButton from "./SetCoverButton";
import Image from "next/image";
import { Star, Trash2, Play } from "lucide-react";
import { GalleryItem } from "@/types/gallery";
import DeleteGalleryButton from "./DeleteGalleryButton";
import EditCaptionButton from "./EditCaptionButton";

interface GalleryCardProps {
  item: GalleryItem;
}

export default function GalleryCard({
  item,
}: GalleryCardProps) {
  return (
    <div className="group overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      <div className="relative aspect-square overflow-hidden">

        {item.mediaType === "VIDEO" ? (
          <>
            <video
              src={item.mediaUrl}
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <Play
                size={50}
                className="text-white"
              />
            </div>
          </>
        ) : (
          <Image
            src={item.thumbnailUrl || item.mediaUrl}
            alt={item.caption ?? "Gallery Image"}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        )}

        {/* Cover Badge */}

        {item.isCover && (
          <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-yellow-500 px-3 py-1 text-xs font-semibold text-white">
            <Star className="h-3 w-3 fill-white" />
            Cover
          </div>
        )}

        {/* Hover Actions */}

        <div className="absolute inset-0 flex items-end justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/30 group-hover:opacity-100">

          <div className="mb-5 flex gap-3">

            <SetCoverButton
            id={item.id}
            isCover={item.isCover}
            />

            <EditCaptionButton
            id={item.id}
            currentCaption={item.caption}
            />

            <DeleteGalleryButton
            id={item.id}
            />

          </div>

        </div>

      </div>

      <div className="space-y-2 p-4">

        <h3 className="truncate font-semibold">
          {item.caption || "Untitled"}
        </h3>

        <div className="text-sm text-slate-500">
          {item.format?.toUpperCase()} • {item.width} × {item.height}
        </div>

      </div>

    </div>
  );
}