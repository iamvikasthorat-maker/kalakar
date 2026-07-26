export default function BookingHeader() {
  return (
    <section className="mb-10 rounded-3xl bg-gradient-to-r from-violet-700 via-fuchsia-600 to-indigo-700 px-8 py-10 text-white shadow-xl">
      <h1 className="text-4xl font-extrabold">
        Book Your Artist
      </h1>

      <p className="mt-3 max-w-2xl text-violet-100">
        Complete the booking details below. Once confirmed,
        you'll be redirected to our secure payment gateway.
      </p>
    </section>
  );
}