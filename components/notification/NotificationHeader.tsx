interface NotificationHeaderProps {
  total: number;
  unread: number;
}

export default function NotificationHeader({
  total,
  unread,
}: NotificationHeaderProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

        <div>

          <h2 className="text-3xl font-bold text-slate-900">
            Notification Center
          </h2>

          <p className="mt-2 text-slate-500">
            View all booking, payment and review updates.
          </p>

        </div>

        <div className="flex gap-4">

          <div className="rounded-2xl bg-indigo-50 px-6 py-4 text-center">

            <p className="text-sm text-slate-500">
              Total
            </p>

            <p className="mt-1 text-2xl font-bold text-indigo-700">
              {total}
            </p>

          </div>

          <div className="rounded-2xl bg-amber-50 px-6 py-4 text-center">

            <p className="text-sm text-slate-500">
              Unread
            </p>

            <p className="mt-1 text-2xl font-bold text-amber-600">
              {unread}
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}