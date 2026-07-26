import {
  CalendarDays,
  IndianRupee,
  MapPin,
  User,
} from "lucide-react";

interface Props {
  booking: {
    eventName: string;
    eventType: string;
    eventDate: string;
    city: string;
    amount: number;

    artist: {
      stageName: string | null;

      user: {
        name: string | null;
      };

      category: {
        name: string;
      };
    };
  } | null;
}

export default function UpcomingBooking({
  booking,
}: Props) {
  if (!booking) {
    return (
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-6 py-5">
          <h3 className="text-lg font-bold text-slate-900">
            Upcoming Booking
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Your next confirmed event
          </p>
        </div>

        <div className="flex h-64 flex-col items-center justify-center px-6 text-center">
          <div className="mb-4 rounded-2xl bg-slate-100 p-4">
            <CalendarDays className="h-8 w-8 text-slate-400" />
          </div>

          <h4 className="font-semibold text-slate-900">
            No Upcoming Bookings
          </h4>

          <p className="mt-2 text-sm text-slate-500">
            Once an artist accepts your booking,
            it will appear here.
          </p>
        </div>
      </section>
    );
  }

  const artistName =
    booking.artist.stageName ??
    booking.artist.user.name ??
    "Artist";

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* Header */}
      <div className="border-b border-slate-100 px-6 py-5">
        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-indigo-100 p-3">
            <CalendarDays className="h-6 w-6 text-indigo-600" />
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Upcoming Booking
            </p>

            <h3 className="text-lg font-bold text-slate-900">
              {booking.eventName}
            </h3>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-4 p-6">

        <InfoRow
          icon={<User className="h-5 w-5 text-indigo-600" />}
          label="Artist"
          value={artistName}
        />

        <InfoRow
          icon={<CalendarDays className="h-5 w-5 text-emerald-600" />}
          label="Event"
          value={`${booking.eventType} • ${new Date(
            booking.eventDate
          ).toLocaleDateString("en-IN", {
            weekday: "short",
            day: "numeric",
            month: "short",
            year: "numeric",
          })}`}
        />

        <InfoRow
          icon={<MapPin className="h-5 w-5 text-rose-500" />}
          label="Location"
          value={booking.city}
        />

        <InfoRow
          icon={<IndianRupee className="h-5 w-5 text-amber-600" />}
          label="Amount"
          value={`₹${booking.amount.toLocaleString("en-IN")}`}
        />

      </div>
    </section>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
      {icon}

      <div>
        <p className="text-xs uppercase tracking-wide text-slate-400">
          {label}
        </p>

        <p className="font-semibold text-slate-900">
          {value}
        </p>
      </div>
    </div>
  );
}