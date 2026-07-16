import {
  Clock3,
  CheckCircle2,
  CreditCard,
  Star,
  XCircle,
} from "lucide-react";

type BookingStatus =
  | "PENDING"
  | "ACCEPTED"
  | "REJECTED"
  | "AWAITING_PAYMENT"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED";

interface Props {
  status: BookingStatus;
}

export default function BookingStatusBadge({
  status,
}: Props) {
  switch (status) {
    case "PENDING":
      return (
        <Badge
          icon={<Clock3 size={16} />}
          text="Pending"
          className="bg-yellow-100 text-yellow-700"
        />
      );

    case "ACCEPTED":
      return (
        <Badge
          icon={<CheckCircle2 size={16} />}
          text="Accepted"
          className="bg-blue-100 text-blue-700"
        />
      );

    case "AWAITING_PAYMENT":
      return (
        <Badge
          icon={<CreditCard size={16} />}
          text="Awaiting Payment"
          className="bg-purple-100 text-purple-700"
        />
      );

    case "CONFIRMED":
      return (
        <Badge
          icon={<CheckCircle2 size={16} />}
          text="Confirmed"
          className="bg-green-100 text-green-700"
        />
      );

    case "COMPLETED":
      return (
        <Badge
          icon={<Star size={16} />}
          text="Completed"
          className="bg-emerald-100 text-emerald-700"
        />
      );

    case "REJECTED":
      return (
        <Badge
          icon={<XCircle size={16} />}
          text="Rejected"
          className="bg-red-100 text-red-700"
        />
      );

    case "CANCELLED":
      return (
        <Badge
          icon={<XCircle size={16} />}
          text="Cancelled"
          className="bg-gray-100 text-gray-700"
        />
      );

    default:
      return null;
  }
}

function Badge({
  icon,
  text,
  className,
}: {
  icon: React.ReactNode;
  text: string;
  className: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${className}`}
    >
      {icon}
      {text}
    </span>
  );
}