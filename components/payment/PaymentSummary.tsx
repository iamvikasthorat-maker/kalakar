import {
  BadgeCheck,
  CreditCard,
  IndianRupee,
  Lock,
} from "lucide-react";

interface Props {
  booking: {
    id: string;
    eventName: string;
    amount: number;
    artist: {
      stageName: string | null;
      user: {
        name: string | null;
      };
    };
  };
}

export default function PaymentSummary({ booking }: Props) {
  const artistName =
    booking.artist.stageName ??
    booking.artist.user.name ??
    "Artist";

  return (
    <div className="rounded-3xl border bg-white p-8 shadow-xl">

      <div className="flex items-center gap-3">

        <div className="rounded-xl bg-green-100 p-3 text-green-600">
          <CreditCard size={24} />
        </div>

        <div>
          <h2 className="text-2xl font-bold">
            Payment Summary
          </h2>

          <p className="text-sm text-gray-500">
            Secure payment powered by Razorpay
          </p>
        </div>

      </div>

      <div className="my-8 border-t" />

      <div className="space-y-5">

        <Row
          label="Booking ID"
          value={booking.id.slice(0, 12)}
        />

        <Row
          label="Artist"
          value={artistName}
        />

        <Row
          label="Event"
          value={booking.eventName}
        />

      </div>

      <div className="my-8 border-t" />

      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">

        <div className="flex items-center justify-between">

          <div>

            <p className="text-sm opacity-90">
              Total Amount
            </p>

            <div className="mt-2 flex items-center gap-2">

              <IndianRupee size={30} />

              <span className="text-4xl font-bold">
                {booking.amount.toLocaleString("en-IN")}
              </span>

            </div>

          </div>

          <BadgeCheck size={40} />

        </div>

      </div>

      <div className="mt-8 space-y-4">

        <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4">

          <Lock
            size={20}
            className="text-green-600"
          />

          <div>

            <p className="font-semibold">
              100% Secure Payment
            </p>

            <p className="text-sm text-gray-500">
              Your payment is encrypted and protected.
            </p>

          </div>

        </div>

        <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4">

          <BadgeCheck
            size={20}
            className="text-indigo-600"
          />

          <div>

            <p className="font-semibold">
              Trusted by Razorpay
            </p>

            <p className="text-sm text-gray-500">
              UPI • Cards • Net Banking • Wallets
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

function Row({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between">

      <span className="text-gray-500">
        {label}
      </span>

      <span className="font-semibold">
        {value}
      </span>

    </div>
  );
}