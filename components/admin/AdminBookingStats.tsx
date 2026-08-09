import {
  Calendar,
  Clock,
  CheckCircle,
  PartyPopper,
  XCircle,
} from "lucide-react";

interface Props {
  stats: {
    totalBookings: number;
    pendingBookings: number;
    confirmedBookings: number;
    completedBookings: number;
    cancelledBookings: number;
  };
}

function Card({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      <div className="mb-4 text-indigo-600">
        {icon}
      </div>

      <p className="text-sm text-slate-500">
        {title}
      </p>

      <h2 className="mt-2 text-3xl font-bold">
        {value}
      </h2>

    </div>
  );
}

export default function AdminBookingStats({
  stats,
}: Props) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">

      <Card
        title="Total"
        value={stats.totalBookings}
        icon={<Calendar />}
      />

      <Card
        title="Pending"
        value={stats.pendingBookings}
        icon={<Clock />}
      />

      <Card
        title="Confirmed"
        value={stats.confirmedBookings}
        icon={<CheckCircle />}
      />

      <Card
        title="Completed"
        value={stats.completedBookings}
        icon={<PartyPopper />}
      />

      <Card
        title="Cancelled"
        value={stats.cancelledBookings}
        icon={<XCircle />}
      />

    </div>
  );
}