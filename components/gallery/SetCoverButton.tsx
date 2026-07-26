"use client";

import { useState } from "react";
import { Star, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface SetCoverButtonProps {
  id: string;
  isCover: boolean;
}

export default function SetCoverButton({
  id,
  isCover,
}: SetCoverButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSetCover() {
    if (isCover) return;

    try {
      setLoading(true);

      const response = await fetch(
        "/api/gallery/cover",
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ id }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update cover");
      }

      router.refresh();
        toast.success("Cover image updated successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to update cover image.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleSetCover}
      disabled={loading || isCover}
      className={`rounded-full p-3 shadow-lg transition hover:scale-110 ${
        isCover
          ? "bg-yellow-500 text-white cursor-default"
          : "bg-white text-yellow-500"
      }`}
      title={
        isCover
          ? "Current Cover"
          : "Set as Cover"
      }
    >
      {loading ? (
        <Loader2
          size={18}
          className="animate-spin"
        />
      ) : (
        <Star
          size={18}
          className={isCover ? "fill-white" : ""}
        />
      )}
    </button>
  );
}