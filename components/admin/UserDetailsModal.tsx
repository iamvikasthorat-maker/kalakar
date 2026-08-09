"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface User {
  id: string;
  name: string | null;
  email: string;
  role: string;
  isBlocked: boolean;

  artist: {
    stageName: string | null;
    category?: {
      name: string;
    } | null;
  } | null;

  _count?: {
    bookings: number;
    reviews: number;
    notifications: number;
  };
}

interface Props {
  user: User | null;
  open: boolean;
  onClose: () => void;
}

export default function UserDetailsModal({
  user,
  open,
  onClose,
}: Props) {
  const router = useRouter();

  const [role, setRole] = useState("CUSTOMER");
  const [blocked, setBlocked] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setRole(user.role);
      setBlocked(user.isBlocked);
    }
  }, [user]);

  if (!open || !user) return null;

  const currentUser = user;

  async function saveChanges() {
    const confirmMessage = blocked
      ? "Are you sure you want to block this user?"
      : "Save these changes?";

    if (!window.confirm(confirmMessage)) {
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(
        `/api/admin/users/${currentUser.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            role,
            isBlocked: blocked,
          }),
        }
      );

      let response: any = {};

      try {
        response = await res.json();
      } catch {
        // Ignore non-JSON responses
      }

      if (!res.ok) {
        toast.error(
          response.message ??
            "Failed to update user."
        );
        return;
      }

      toast.success(
        response.message ??
          "User updated successfully."
      );

      router.refresh();

      onClose();
    } catch (error) {
      console.error(error);

      toast.error(
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

      <div className="w-full max-w-2xl rounded-3xl bg-white shadow-2xl">

        <div className="flex items-center justify-between border-b p-6">

          <h2 className="text-2xl font-bold">
            User Details
          </h2>

          <button
            onClick={onClose}
            disabled={loading}
            className="text-2xl transition hover:text-red-500 disabled:opacity-50"
          >
            ×
          </button>

        </div>

        <div className="space-y-6 p-6">

          <div className="grid gap-4 md:grid-cols-2">

            <Info
              label="Name"
              value={currentUser.name ?? "-"}
            />

            <Info
              label="Email"
              value={currentUser.email}
            />

            <Info
              label="Artist"
              value={currentUser.artist?.stageName ?? "-"}
            />

            <Info
              label="Category"
              value={
                currentUser.artist?.category?.name ??
                "-"
              }
            />

          </div>

          <div className="grid gap-4 md:grid-cols-3">

            <Stat
              title="Bookings"
              value={
                currentUser._count?.bookings ?? 0
              }
            />

            <Stat
              title="Reviews"
              value={
                currentUser._count?.reviews ?? 0
              }
            />

            <Stat
              title="Notifications"
              value={
                currentUser._count
                  ?.notifications ?? 0
              }
            />

          </div>

          <div className="space-y-5 rounded-2xl border p-5">

            <div>

              <label className="mb-2 block font-medium">
                Role
              </label>

              <select
                value={role}
                disabled={loading}
                onChange={(e) =>
                  setRole(e.target.value)
                }
                className="w-full rounded-xl border px-4 py-3 disabled:bg-slate-100"
              >
                <option value="CUSTOMER">
                  Customer
                </option>

                <option value="ARTIST">
                  Artist
                </option>

                <option value="ADMIN">
                  Admin
                </option>

              </select>

            </div>

            <label className="flex items-center gap-3">

              <input
                type="checkbox"
                checked={blocked}
                disabled={loading}
                onChange={(e) =>
                  setBlocked(e.target.checked)
                }
              />

              <span>
                Block this user
              </span>

            </label>

            <button
              onClick={saveChanges}
              disabled={loading}
              className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading
                ? "Saving..."
                : "Save Changes"}
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>

      <p className="text-sm text-slate-500">
        {label}
      </p>

      <p className="mt-1 font-semibold">
        {value}
      </p>

    </div>
  );
}

function Stat({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl bg-slate-100 p-5 text-center">

      <p className="text-sm text-slate-500">
        {title}
      </p>

      <p className="mt-2 text-3xl font-bold">
        {value}
      </p>

    </div>
  );
}