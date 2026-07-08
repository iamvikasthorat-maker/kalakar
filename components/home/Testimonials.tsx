const reviews = [
  {
    name: "Neha & Amit",
    city: "Mumbai",
    text: "Booked a singer for our wedding. The performance was outstanding.",
  },
  {
    name: "Mehul Shah",
    city: "Bengaluru",
    text: "Kalakar made it very easy to hire artists for our corporate event.",
  },
  {
    name: "Ritika Malhotra",
    city: "Delhi",
    text: "Professional artists and a smooth booking experience.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          What Our Customers Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <div className="text-yellow-500 text-xl mb-4">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="text-gray-600 italic">
                "{review.text}"
              </p>

              <div className="mt-6 font-bold">
                {review.name}
              </div>

              <div className="text-gray-500">
                {review.city}
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}