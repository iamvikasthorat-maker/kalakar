"use client";

import { ImageIcon } from "lucide-react";

export default function GalleryEmptyState() {
  return (
    <div className="rounded-3xl border-2 border-dashed border-slate-300 bg-white py-20 text-center">

      <ImageIcon
        size={70}
        className="mx-auto text-slate-300"
      />

      <h2 className="mt-6 text-2xl font-bold">
        No media uploaded yet
      </h2>

      <p className="mt-3 text-slate-500">
        Start building your portfolio by uploading your first photo or video.
      </p>

    </div>
  );
}