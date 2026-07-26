import { PaymentStatus } from "@prisma/client";
import {
  CheckCircle2,
  Clock3,
  XCircle,
  RotateCcw,
} from "lucide-react";

interface Props {
  status: PaymentStatus;
}

export default function PaymentStatusBadge({
  status,
}: Props) {
  switch (status) {
    case PaymentStatus.PAID:
      return (
        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
          <CheckCircle2 className="h-4 w-4" />
          Paid
        </span>
      );

    case PaymentStatus.PENDING:
      return (
        <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-700">
          <Clock3 className="h-4 w-4" />
          Pending
        </span>
      );

    case PaymentStatus.FAILED:
      return (
        <span className="inline-flex items-center gap-2 rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-700">
          <XCircle className="h-4 w-4" />
          Failed
        </span>
      );

    case PaymentStatus.REFUNDED:
      return (
        <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">
          <RotateCcw className="h-4 w-4" />
          Refunded
        </span>
      );

    default:
      return null;
  }
}