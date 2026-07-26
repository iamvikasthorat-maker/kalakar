import Image from "next/image";
import SearchBar from "@/components/layout/SearchBar";
import Stats from "@/components/layout/Stats";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#110526] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_68%_18%,rgba(226,76,184,0.4),transparent_25%),radial-gradient(circle_at_84%_75%,rgba(109,55,230,0.35),transparent_28%),linear-gradient(105deg,#0d0422_0%,#26104b_52%,#100523_100%)]" />
      <div className="absolute inset-y-0 right-0 w-full opacity-35 sm:w-[56%] sm:opacity-55 lg:w-[48%]">
        <Image
          src="/images/Hero.jpg"
          alt="Singer performing on stage"
          fill
          priority
          sizes="(min-width: 1024px) 48vw, 56vw"
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#110526] via-[#16062d]/90 to-transparent" />

      <div className="relative mx-auto flex min-h-[560px] max-w-7xl items-center px-6 py-16 sm:min-h-[590px]">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-fuchsia-200">
            India’s trusted artist marketplace
          </p>
          <h1 className="text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Find & Book
            <span className="block bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">
              Talented Artists
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-violet-100 sm:text-lg">
            From singers to dancers, musicians to photographers — find the perfect artist for every special occasion.
          </p>

          <SearchBar />
          <Stats />
        </div>
      </div>
    </section>
  );
}
