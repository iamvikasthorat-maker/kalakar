"use client";

import Link from "next/link";
import { Bell, CalendarDays } from "lucide-react";

interface Notification {
  id: string;
  bookingId?: string | null;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  createdAt: Date | string;
}

interface Props {
  notification: Notification;
}

export default function NotificationCard({
  notification,
}: Props) {
  return (
    <Link
      href={
        notification.bookingId
          ? `/customer/bookings/${notification.bookingId}`
          : "/notifications"
      }
      className="block"
    >
      <div
        className={`rounded-2xl border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
          notification.isRead
            ? "border-slate-200"
            : "border-violet-400 bg-violet-50"
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex gap-4">
            <div className="rounded-full bg-violet-100 p-3">
              <Bell className="h-5 w-5 text-violet-700" />
            </div>

            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-900">
                {notification.title}
              </h3>

              <p className="mt-1 text-sm leading-6 text-slate-600">
                {notification.message}
              </p>

              <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
                <CalendarDays className="h-4 w-4" />

                <span>
                  {new Date(notification.createdAt).toLocaleString("en-IN", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </span>
              </div>
            </div>
          </div>

          {!notification.isRead && (
            <span className="h-3 w-3 rounded-full bg-violet-600" />
          )}
        </div>
      </div>
    </Link>
  );
}