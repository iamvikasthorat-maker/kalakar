import Image from "next/image";
import SearchBar from "@/components/layout/SearchBar";
/*import Button from "../ui/Button";*/
/*import Button from "../ui/Button";*/
import Stats from "@/components/layout/Stats";
export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-purple-900 via-purple-700 to-purple-600 text-white">
      <div className="mx-auto grid min-h-[85vh] max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">

        {/* Left */}

        <div>

          <h1 className="text-6xl font-bold leading-tight">
            Find & Book
            <br />
            Talented Artists
          </h1>

          <p className="mt-6 text-xl text-purple-100">
            From singers to dancers, musicians to painters —
            find the perfect artist for every celebration.
          </p>

          <SearchBar />
          
          <Stats />

          <div className="mt-16 flex gap-12">

            <div>
              <h2 className="text-3xl font-bold">1000+</h2>
              <p>Verified Artists</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold">5000+</h2>
              <p>Bookings</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold">4.9★</h2>
              <p>Customer Rating</p>
            </div>

          </div>

        </div>

        {/* Right */}

        <div className="flex justify-center">

          <Image
            src="/images/hero.jpg"
            alt="Singer"
            width={200}
            height={300}
            className="rounded-3xl object-cover shadow-2xl"
            priority
          />

        </div>

      </div>
    </section>
  );
}