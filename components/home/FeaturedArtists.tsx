import Image from "next/image";
import { Star, MapPin } from "lucide-react";

const artists = [
  {
    name: "Ananya Sharma",
    category: "Playback Singer",
    city: "Mumbai",
    price: "₹15,000",
    image: "/public/images/artists/artist1.jpg",
    rating: 4.9,
  },
  {
    name: "Priya Natraj",
    category: "Classical Dancer",
    city: "Bengaluru",
    price: "₹12,000",
    image: "/public/images/artists/artist2.jpg",
    rating: 4.8,
  },
  {
    name: "Rohit Verma",
    category: "Guitarist",
    city: "Delhi",
    price: "₹10,000",
    image: "/public/images/artists/artist3.jpg",
    rating: 4.7,
  },
  {
    name: "Karan Malhotra",
    category: "Photographer",
    city: "Pune",
    price: "₹18,000",
    image: "/public/images/artists/artist4.jpg",
    rating: 5.0,
  },
];

export default function FeaturedArtists() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-12 text-center text-4xl font-bold">
          Featured Artists
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {artists.map((artist) => (
            <div
              key={artist.name}
              className="overflow-hidden rounded-2xl bg-white shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"
            >
              <Image
                src={artist.image}
                alt={artist.name}
                width={400}
                height={300}
                className="h-64 w-full object-cover"
              />

              <div className="p-5">
                <h3 className="text-xl font-bold">{artist.name}</h3>

                <p className="text-purple-600">
                  {artist.category}
                </p>

                <div className="mt-2 flex items-center gap-2 text-gray-500">
                  <MapPin size={16} />
                  {artist.city}
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="font-bold text-purple-700">
                    {artist.price}
                  </span>

                  <div className="flex items-center gap-1">
                    <Star
                      size={16}
                      className="fill-yellow-400 text-yellow-400"
                    />
                    {artist.rating}
                  </div>
                </div>

                <button className="mt-5 w-full rounded-xl bg-purple-700 py-3 text-white transition hover:bg-purple-800">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="rounded-xl bg-purple-700 px-8 py-4 text-white transition hover:bg-purple-800">
            View All Artists
          </button>
        </div>
      </div>
    </section>
  );
}