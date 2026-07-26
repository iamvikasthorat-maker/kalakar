import PaymentHistoryCard from "./PaymentHistoryCard";

interface Props {
  bookings: {
    id: string;
    eventName: string;
    eventType: string;
    eventDate: Date;
    amount: number;

    paymentStatus: any;
    paymentAmount: number | null;
    razorpayPaymentId: string | null;
    paidAt: Date | null;

    artist: {
      stageName: string | null;

      category: {
        name: string;
      };

      user: {
        name: string | null;
      };
    };
  }[];
}

export default function PaymentHistory({
  bookings,
}: Props) {
  if (bookings.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white py-20 text-center shadow-sm">
        <div className="mx-auto max-w-md">
          <h2 className="text-2xl font-bold text-slate-900">
            No Payments Yet
          </h2>

          <p className="mt-3 text-slate-500">
            Once you make your first booking payment,
            it will appear here along with its payment
            status and transaction details.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {bookings.map((booking) => (
        <PaymentHistoryCard
          key={booking.id}
          booking={booking}
        />
      ))}
    </div>
  );
}