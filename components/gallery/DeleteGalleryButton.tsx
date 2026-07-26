"use client";

import { useState } from "react";
import { Trash2, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface DeleteGalleryButtonProps {
  id: string;
}

export default function DeleteGalleryButton({
  id,
}: DeleteGalleryButtonProps) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this media?"
    );

    if (!confirmed) return;

    try {
      setLoading(true);

      const response = await fetch(
        `/api/gallery/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Delete failed");
      }

      router.refresh();
        toast.success("Media deleted successfully!");


    } catch (error) {
      console.error(error);

      toast.error("Failed to delete media.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="rounded-full bg-red-500 p-3 text-white shadow-lg transition hover:scale-110 disabled:opacity-60"
      title="Delete"
    >
      {loading ? (
        <Loader2
          size={18}
          className="animate-spin"
        />
      ) : (
        <Trash2 size={18} />
      )}
    </button>
  );
}