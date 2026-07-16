import { prisma } from "@/lib/prisma";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ArtistGrid from "@/components/artist/ArtistGrid";
import SearchFilters from "@/components/artist/SearchFilters";

interface Props {
  searchParams: Promise<{
    search?: string;
    category?: string;
    city?: string;
    price?: string;
    sort?: string;
  }>;
}

export default async function ArtistsPage({
  searchParams,
}: Props) {
  const params = await searchParams;

  const search = params.search ?? "";
  const category = params.category ?? "";
  const city = params.city ?? "";
  const price = params.price
    ? Number(params.price)
    : undefined;

  const sort = params.sort ?? "rating";

  const categories = await prisma.category.findMany({
    orderBy: {
      name: "asc",
    },
  });

  const cities = await prisma.artist.findMany({
    where: {
      verified: true,
    },
    select: {
      city: true,
    },
    distinct: ["city"],
    orderBy: {
      city: "asc",
    },
  });

  const artists = await prisma.artist.findMany({
    /*where: {
      verified: true,

      ...(search && {
      iclude: {
        user: { true
          name: { true
            contains: search,
            mode: "insensitive",
          },
        },
      }),

      ...(category && {
        category: {
          name: category,
        },
      }),

      ...(city && {
        city,
      }),

      ...(price && {
        price: {
          lte: price,
        },
      }),
    },*/

    include: {
      user: true,
      category: true,
    },

    orderBy:
      sort === "priceLow"
        ? { price: "asc" }
        : sort === "priceHigh"
        ? { price: "desc" }
        : { rating: "desc" },
  });

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50">
        {/* Hero */}
        <section className="bg-gradient-to-r from-purple-700 via-purple-600 to-pink-500 py-20 text-white">
          <div className="mx-auto max-w-7xl px-6">
            <h1 className="text-5xl font-extrabold md:text-6xl">
              Find Your Perfect Artist
            </h1>

            <p className="mt-5 max-w-2xl text-lg text-purple-100">
              Discover verified singers, dancers,
              musicians, DJs, photographers,
              comedians and performers for every
              special occasion.
            </p>
          </div>
        </section>

        {/* Artists */}
        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-gray-900">
              Browse Artists
            </h2>

            <p className="mt-2 text-gray-500">
              {artists.length} verified artists
              available
            </p>
          </div>

          <SearchFilters
            categories={categories.map(
              (category) => category.name
            )}
            cities={cities.map(
              (city) => city.city
            )}
          />

          <ArtistGrid artists={artists} />
        </section>
      </main>

      <Footer />
    </>
  );
}