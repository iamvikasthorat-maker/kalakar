import {
  CalendarDays,
  Clock3,
  MapPin,
  User,
} from "lucide-react";

interface Props {
  booking: {
    eventType: string;
    city: string;
    eventDate: Date;
    customer: {
      name: string | null;
    };
  } | null;
}

export default function UpcomingEvent({
  booking,
}: Props) {
  if (!booking) {
    return (
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-6 py-5">
          <h3 className="text-lg font-bold text-slate-900">
            Upcoming Event
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Your next confirmed performance
          </p>
        </div>

        <div className="flex h-56 flex-col items-center justify-center px-6 text-center">
          <div className="mb-4 rounded-2xl bg-slate-100 p-4">
            <CalendarDays className="h-8 w-8 text-slate-400" />
          </div>

          <h4 className="font-semibold text-slate-900">
            No Upcoming Events
          </h4>

          <p className="mt-2 text-sm text-slate-500">
            Accepted bookings will appear here.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* Header */}
      <div className="border-b border-slate-100 px-6 py-5">
        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-indigo-100 p-3">
            <Clock3 className="h-6 w-6 text-indigo-600" />
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Next Performance
            </p>

            <h3 className="text-lg font-bold text-slate-900">
              {booking.eventType}
            </h3>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-4 p-6">
        <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
          <CalendarDays className="h-5 w-5 text-indigo-600" />

          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">
              Event Date
            </p>

            <p className="font-semibold text-slate-900">
              {new Date(
                booking.eventDate
              ).toLocaleDateString("en-IN", {
                weekday: "short",
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
          <MapPin className="h-5 w-5 text-rose-500" />

          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">
              Location
            </p>

            <p className="font-semibold text-slate-900">
              {booking.city}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
          <User className="h-5 w-5 text-emerald-600" />

          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">
              Customer
            </p>

            <p className="font-semibold text-slate-900">
              {booking.customer.name ?? "Customer"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}