"use client";

import { useRef, useState } from "react";
import { Loader2, Video } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

import { uploadPerformance } from "@/lib/performance-upload";

export default function PerformanceUploader() {
  const router = useRouter();

  const fileInputRef =
    useRef<HTMLInputElement>(null);

  const [uploading, setUploading] =
    useState(false);

  async function handleUpload(file: File) {
    try {
      setUploading(true);

      const result =
        await uploadPerformance(file);

      const response = await fetch(
        "/api/performances/save",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            title: file.name.replace(/\.[^/.]+$/, ""),

        category: "General",

        publicId: result.public_id,

        videoUrl: result.secure_url,

        thumbnailUrl: null,

        duration: result.duration,

        fileSize: result.bytes,

        format: result.format,
        }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ??
            "Upload failed."
        );
      }

      toast.success(
        "Performance uploaded successfully!"
      );

      router.refresh();
    } catch (error) {
      console.error(error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Upload failed."
      );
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
        accept="video/*"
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
        className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-105 disabled:opacity-60"
      >
        {uploading ? (
          <Loader2
            size={20}
            className="animate-spin"
          />
        ) : (
          <Video size={20} />
        )}

        {uploading
          ? "Uploading..."
          : "Upload Performance"}
      </button>
    </>
  );
}