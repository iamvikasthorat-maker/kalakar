"use client";

import Image from "next/image";
import { X } from "lucide-react";

interface GalleryLightboxProps {
  open: boolean;
  onClose: () => void;
  mediaUrl: string;
  mediaType: "IMAGE" | "VIDEO";
  caption?: string | null;
}

export default function GalleryLightbox({
  open,
  onClose,
  mediaUrl,
  mediaType,
  caption,
}: GalleryLightboxProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] max-w-6xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -right-3 -top-3 z-10 rounded-full bg-white p-2 shadow-lg"
        >
          <X size={22} />
        </button>

        {mediaType === "IMAGE" ? (
          <div className="relative h-[80vh] w-[90vw] max-w-5xl">
            <Image
              src={mediaUrl}
              alt="Preview"
              fill
              className="object-contain"
              sizes="90vw"
              priority
            />
          </div>
        ) : (
          <video
            src={mediaUrl}
            controls
            autoPlay
            className="max-h-[80vh] max-w-[90vw] rounded-xl"
          />
        )}

        {caption && (
          <div className="mt-4 rounded-lg bg-white/10 p-4 text-center text-white">
            {caption}
          </div>
        )}
      </div>
    </div>
  );
}