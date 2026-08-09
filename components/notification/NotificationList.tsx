"use client";

import { useMemo, useState } from "react";
import NotificationCard from "./NotificationCard";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  createdAt: Date;
}

interface Props {
  notifications: Notification[];
}

export default function NotificationList({
  notifications,
}: Props) {
  const [filter, setFilter] = useState<
    "ALL" | "READ" | "UNREAD"
  >("ALL");

  const filtered = useMemo(() => {
    switch (filter) {
      case "READ":
        return notifications.filter(
          (n) => n.isRead
        );

      case "UNREAD":
        return notifications.filter(
          (n) => !n.isRead
        );

      default:
        return notifications;
    }
  }, [notifications, filter]);

  return (
    <div className="space-y-6">

      <div className="flex gap-3">

        <button
          onClick={() => setFilter("ALL")}
          className="rounded-xl bg-slate-100 px-4 py-2"
        >
          All
        </button>

        <button
          onClick={() => setFilter("UNREAD")}
          className="rounded-xl bg-indigo-100 px-4 py-2"
        >
          Unread
        </button>

        <button
          onClick={() => setFilter("READ")}
          className="rounded-xl bg-emerald-100 px-4 py-2"
        >
          Read
        </button>

      </div>

      {filtered.length === 0 ? (

        <div className="rounded-3xl border border-dashed border-slate-300 bg-white py-24 text-center">

          <h3 className="text-2xl font-bold">
            No Notifications
          </h3>

          <p className="mt-3 text-slate-500">
            Nothing to show here.
          </p>

        </div>

      ) : (

        <div className="space-y-4">

          {filtered.map((notification) => (

            <NotificationCard
              key={notification.id}
              notification={notification}
            />

          ))}

        </div>

      )}

    </div>
  );
}