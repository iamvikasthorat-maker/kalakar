import {
  CheckCircle2,
  Clock3,
  Circle,
} from "lucide-react";

type BookingStatus =
  | "PENDING"
  | "ACCEPTED"
  | "AWAITING_PAYMENT"
  | "CONFIRMED"
  | "COMPLETED"
  | "REJECTED"
  | "CANCELLED";

interface Props {
  status: BookingStatus;
}

const steps = [
  {
    key: "PENDING",
    label: "Booking Created",
  },
  {
    key: "ACCEPTED",
    label: "Artist Accepted",
  },
  {
    key: "CONFIRMED",
    label: "Booking Confirmed",
  },
  {
    key: "COMPLETED",
    label: "Event Completed",
  },
];

const order: BookingStatus[] = [
  "PENDING",
  "ACCEPTED",
  "AWAITING_PAYMENT",
  "CONFIRMED",
  "COMPLETED",
];

export default function BookingTimeline({
  status,
}: Props) {
  const currentIndex = order.indexOf(status);

  return (
    <div className="rounded-3xl bg-white p-8 shadow">

      <h2 className="mb-6 text-2xl font-bold">
        Booking Timeline
      </h2>

      <div className="space-y-6">

        {steps.map((step, index) => {

          const complete =
            currentIndex >= index;

          return (
            <div
              key={step.key}
              className="flex items-center gap-4"
            >
              {complete ? (
                <CheckCircle2
                  className="text-green-600"
                  size={24}
                />
              ) : (
                <Circle
                  className="text-slate-400"
                  size={24}
                />
              )}

              <span
                className={
                  complete
                    ? "font-semibold"
                    : "text-slate-500"
                }
              >
                {step.label}
              </span>

            </div>
          );

        })}

        {(status === "REJECTED" ||
          status === "CANCELLED") && (

          <div className="flex items-center gap-4">

            <Clock3
              className="text-red-600"
              size={24}
            />

            <span className="font-semibold text-red-600">
              {status === "REJECTED"
                ? "Booking Rejected"
                : "Booking Cancelled"}
            </span>

          </div>

        )}

      </div>

    </div>
  );
}