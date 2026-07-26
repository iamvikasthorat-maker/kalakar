import CustomerBookingCard from "./CustomerBookingCard";

interface Props {
  bookings: any[];
}

export default function CustomerBookingsPage({
  bookings,
}: Props) {
  return (
    <div className="space-y-8">

      <div>

        <h1 className="text-4xl font-bold">
          My Bookings
        </h1>

        <p className="mt-2 text-slate-500">
          View and manage all your bookings.
        </p>

      </div>

      {bookings.length === 0 ? (

        <div className="rounded-3xl bg-white p-12 text-center shadow">

          <h2 className="text-2xl font-bold">
            No bookings yet
          </h2>

          <p className="mt-3 text-slate-500">
            Book your first artist from Kalakar.com.
          </p>

        </div>

      ) : (

        <div className="space-y-6">

          {bookings.map((booking) => (

            <CustomerBookingCard
              key={booking.id}
              booking={booking}
            />

          ))}

        </div>

      )}

    </div>
  );
}