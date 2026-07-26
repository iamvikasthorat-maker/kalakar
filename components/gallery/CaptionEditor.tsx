"use client";

import { useState } from "react";
import { Check, Pencil, X } from "lucide-react";

interface CaptionEditorProps {
  galleryId: string;
  initialCaption: string | null;
  onSaved?: () => void;
}

export default function CaptionEditor({
  galleryId,
  initialCaption,
  onSaved,
}: CaptionEditorProps) {
  const [editing, setEditing] = useState(false);
  const [caption, setCaption] = useState(initialCaption ?? "");
  const [saving, setSaving] = useState(false);

  async function saveCaption() {
    try {
      setSaving(true);

      const response = await fetch("/api/gallery/caption", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: galleryId,
          caption,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save caption.");
      }

      setEditing(false);
      onSaved?.();
    } catch (error) {
      console.error(error);
      alert("Unable to save caption.");
    } finally {
      setSaving(false);
    }
  }

  if (editing) {
    return (
      <div className="space-y-3">
        <input
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Write a caption..."
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
        />

        <div className="flex gap-2">
          <button
            onClick={saveCaption}
            disabled={saving}
            className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-60"
          >
            <Check size={16} />
            {saving ? "Saving..." : "Save"}
          </button>

          <button
            onClick={() => {
              setCaption(initialCaption ?? "");
              setEditing(false);
            }}
            className="flex items-center gap-2 rounded-lg bg-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-400"
          >
            <X size={16} />
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <p className="min-h-[42px] text-sm text-slate-600">
        {caption || "No caption"}
      </p>

      <button
        onClick={() => setEditing(true)}
        className="mt-3 flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700"
      >
        <Pencil size={15} />
        Edit Caption
      </button>
    </div>
  );
}