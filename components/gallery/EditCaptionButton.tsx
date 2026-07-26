"use client";

import { useState } from "react";
import { Pencil, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface EditCaptionButtonProps {
  id: string;
  currentCaption: string | null;
}

export default function EditCaptionButton({
  id,
  currentCaption,
}: EditCaptionButtonProps) {
  const router = useRouter();

  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [caption, setCaption] = useState(
    currentCaption ?? ""
  );

  async function handleSave() {
    try {
      setLoading(true);

      const response = await fetch(
        "/api/gallery/caption",
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id,
            caption,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed");
      }

      toast.success("Caption updated successfully!");

      setEditing(false);

      router.refresh();
    } catch (error) {
      console.error(error);

      toast.error("Unable to update caption.");
    } finally {
      setLoading(false);
    }
  }

  if (editing) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-black/70 p-4">

        <div className="w-full rounded-xl bg-white p-4">

          <input
            value={caption}
            onChange={(e) =>
              setCaption(e.target.value)
            }
            placeholder="Enter caption..."
            className="w-full rounded-lg border px-3 py-2 outline-none focus:border-indigo-500"
          />

          <div className="mt-4 flex justify-end gap-2">

            <button
              onClick={() =>
                setEditing(false)
              }
              className="rounded-lg border px-4 py-2"
            >
              Cancel
            </button>

            <button
              onClick={handleSave}
              disabled={loading}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-white"
            >
              {loading ? (
                <Loader2
                  size={18}
                  className="animate-spin"
                />
              ) : (
                "Save"
              )}
            </button>

          </div>

        </div>

      </div>
    );
  }

  return (
    <button
      onClick={() => setEditing(true)}
      className="rounded-full bg-white p-3 shadow-lg transition hover:scale-110"
      title="Edit Caption"
    >
      <Pencil
        size={18}
        className="text-indigo-600"
      />
    </button>
  );
}