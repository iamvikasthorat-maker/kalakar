"use client";

import { useEffect, useState } from "react";
import { X, Send } from "lucide-react";

interface Comment {
  id: string;
  comment: string;
  createdAt: string;

  user: {
    id: string;
    name: string | null;
    imageUrl: string | null;
  };
}

interface Props {
  performanceId: string;
  open: boolean;
  onClose: () => void;
}

export default function PerformanceComments({
  performanceId,
  open,
  onClose,
}: Props) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;

    loadComments();
  }, [open]);

  async function loadComments() {
    const response = await fetch(
      `/api/performances/${performanceId}/comments`
    );

    if (!response.ok) return;

    const data = await response.json();

    setComments(data);
  }

  async function addComment() {
    if (!text.trim()) return;

    try {
      setLoading(true);

      const response = await fetch(
        `/api/performances/${performanceId}/comments`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            comment: text,
          }),
        }
      );

      if (!response.ok) return;

      const newComment = await response.json();

      setComments((prev) => [
        newComment,
        ...prev,
      ]);

      setText("");
    } finally {
      setLoading(false);
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70">
      <div className="absolute bottom-0 h-[70vh] w-full rounded-t-3xl bg-white">

        <div className="flex items-center justify-between border-b p-5">
          <h2 className="text-xl font-bold">
            Comments
          </h2>

          <button onClick={onClose}>
            <X />
          </button>
        </div>

        <div className="h-[calc(70vh-140px)] overflow-y-auto p-5">
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="mb-5"
            >
              <p className="font-semibold">
                {comment.user.name}
              </p>

              <p className="text-slate-700">
                {comment.comment}
              </p>
            </div>
          ))}
        </div>

        <div className="flex gap-3 border-t p-5">
          <input
            value={text}
            onChange={(e) =>
              setText(e.target.value)
            }
            placeholder="Write a comment..."
            className="flex-1 rounded-xl border px-4 py-3 outline-none"
          />

          <button
            disabled={loading}
            onClick={addComment}
            className="rounded-xl bg-violet-600 px-5 text-white"
          >
            <Send size={18} />
          </button>
        </div>

      </div>
    </div>
  );
}