"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Trash2, Pencil } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import EditPerformanceModal from "./EditPerformanceModal";

interface Performance {
  id: string;
  title: string;
  category: string;
  description?: string | null;
  videoUrl: string;
  views: number;
  createdAt: Date;
}

interface Props {
  performances: Performance[];
}

export default function PerformanceGrid({
  performances,
}: Props) {
  const router = useRouter();

  const [selectedPerformance, setSelectedPerformance] =
    useState<Performance | null>(null);

  const [editOpen, setEditOpen] =
    useState(false);

  async function deletePerformance(id: string) {
    const confirmed = window.confirm(
      "Delete this performance?"
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(
        `/api/performances/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ?? "Delete failed."
        );
      }

      toast.success("Performance deleted.");

      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    }
  }

  if (performances.length === 0) {
    return (
      <div className="mt-10 rounded-3xl border-2 border-dashed border-slate-300 bg-white p-16 text-center">
        <h2 className="text-2xl font-bold">
          No Performances Yet
        </h2>

        <p className="mt-3 text-slate-500">
          Upload your first performance video to showcase your talent.
        </p>
      </div>
    );
  }

  return (
    <>
      <EditPerformanceModal
        open={editOpen}
        onClose={() => {
          setEditOpen(false);
          setSelectedPerformance(null);
        }}
        performance={selectedPerformance}
      />

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {performances.map((performance) => (

          <div
            key={performance.id}
            className="overflow-hidden rounded-3xl bg-white shadow-lg"
          >

            <video
              src={performance.videoUrl}
              controls
              className="h-64 w-full object-cover"
            />

            <div className="space-y-3 p-5">

              <h3 className="text-lg font-bold">
                {performance.title}
              </h3>

              <p className="text-sm text-slate-500">
                {performance.category}
              </p>

              <div className="flex items-center justify-between text-sm text-slate-500">

                <span>
                  👁 {performance.views} Views
                </span>

                <span>
                  {format(
                    performance.createdAt,
                    "dd MMM yyyy"
                  )}
                </span>

              </div>

              <div className="mt-4 flex gap-3">

                <button
                  onClick={() => {
                    setSelectedPerformance(
                      performance
                    );
                    setEditOpen(true);
                  }}
                  className="flex-1 rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-700"
                >
                  <span className="flex items-center justify-center gap-2">
                    <Pencil size={18} />
                    Edit
                  </span>
                </button>

                <button
                  onClick={() =>
                    deletePerformance(
                      performance.id
                    )
                  }
                  className="flex-1 rounded-xl bg-red-600 px-4 py-3 font-semibold text-white transition hover:bg-red-700"
                >
                  <span className="flex items-center justify-center gap-2">
                    <Trash2 size={18} />
                    Delete
                  </span>
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>
    </>
  );
}