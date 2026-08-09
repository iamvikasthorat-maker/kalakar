"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface Props {
  open: boolean;
  onClose: () => void;
  performance: {
    id: string;
    title: string;
    category: string;
    description?: string | null;
  } | null;
}

export default function EditPerformanceModal({
  open,
  onClose,
  performance,
}: Props) {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {
    if (performance) {
      setTitle(performance.title);
      setCategory(performance.category);
      setDescription(
        performance.description ?? ""
      );
    }
  }, [performance]);

  if (!open || !performance) return null;

  async function save() {
    try {
      setLoading(true);

      const response = await fetch(
        `/api/performances/${performance.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            title,
            category,
            description,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ??
            "Update failed."
        );
      }

      toast.success(
        "Performance updated."
      );

      router.refresh();

      onClose();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6">

      <div className="w-full max-w-xl rounded-3xl bg-white p-8 shadow-2xl">

        <h2 className="text-2xl font-bold">
          Edit Performance
        </h2>

        <div className="mt-6 space-y-5">

          <div>
            <label className="mb-2 block font-medium">
              Title
            </label>

            <input
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              className="w-full rounded-xl border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Category
            </label>

            <input
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
              className="w-full rounded-xl border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Description
            </label>

            <textarea
              rows={4}
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              className="w-full rounded-xl border p-3"
            />
          </div>

        </div>

        <div className="mt-8 flex justify-end gap-3">

          <button
            onClick={onClose}
            className="rounded-xl border px-5 py-3"
          >
            Cancel
          </button>

          <button
            onClick={save}
            disabled={loading}
            className="rounded-xl bg-violet-700 px-5 py-3 font-semibold text-white disabled:opacity-50"
          >
            {loading
              ? "Saving..."
              : "Save Changes"}
          </button>

        </div>

      </div>

    </div>
  );
}