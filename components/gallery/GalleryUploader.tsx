"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { uploadToCloudinary } from "@/lib/cloudinary-upload";

interface GalleryUploaderProps {
  onUploaded?: () =>void;
}

export default function GalleryUploader({
  onUploaded,
}: GalleryUploaderProps) {
  const router = useRouter();

  const fileInputRef =
    useRef<HTMLInputElement>(null);

  const [uploading, setUploading] =
    useState(false);

  async function handleUpload(
    file: File
  ) {
    try {
      setUploading(true);

      const result =
        await uploadToCloudinary(file);

      const response = await fetch(
        "/api/gallery/save",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            publicId: result.public_id,
            mediaUrl: result.secure_url,

            mediaType:
              result.resource_type ===
              "video"
                ? "VIDEO"
                : "IMAGE",

            folder: result.folder,

            width: result.width,

            height: result.height,

            duration: result.duration,

            fileSize: result.bytes,

            format: result.format,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(
          "Database save failed."
        );
      }

      router.refresh();

      toast.success("Media uploaded successfully!");

      onUploaded?.();

    } catch (error) {
      console.error(error);

      toast.error("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <>
      <input
        ref={fileInputRef}
        hidden
        type="file"
        accept="
image/*,
video/*
"
        onChange={(event) => {
          const file =
            event.target.files?.[0];

          if (file) {
            handleUpload(file);
          }
        }}
      />

      <button
        type="button"
        disabled={uploading}
        onClick={() =>
          fileInputRef.current?.click()
        }
        className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-105 hover:shadow-xl disabled:opacity-60"
      >
        {uploading ? (
          <Loader2
            className="animate-spin"
            size={20}
          />
        ) : (
          <ImagePlus size={20} />
        )}

        {uploading
          ? "Uploading..."
          : "Choose Photos & Videos"}
      </button>
    </>
  );
}