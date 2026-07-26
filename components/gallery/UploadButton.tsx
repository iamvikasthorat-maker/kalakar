"use client";

import { ImagePlus } from "lucide-react";

interface UploadButtonProps {
  onClick: () => void;
}

export default function UploadButton({
  onClick,
}: UploadButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white transition-all hover:bg-purple-700 hover:shadow-lg"
    >
      <ImagePlus size={20} />

      Upload Media
    </button>
  );
}