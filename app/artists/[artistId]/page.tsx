import { notFound } from "next/navigation";
import BookingCard from "@/components/public-profile/BookingCard";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AboutSection from "@/components/public-profile/AboutSection";
import HeroSection from "@/components/public-profile/HeroSection";
import GallerySection from "@/components/public-profile/GallerySection";
import ReviewsSection from "@/components/public-profile/ReviewsSection";


import {
  getArtistPublicProfile,
  getSimilarArtists,
} from "@/lib/services/artist";
import SimilarArtistsSection from "@/components/artist/SimilarArtistsSection";



interface PageProps {
  params: Promise<{
    artistId: string;
  }>;
}


export async function generateMetadata({
  params,
}: PageProps) {

  const { artistId } = await params;

  const artist = await getArtistPublicProfile(
    artistId
  );

  if (!artist) {
    return {
      title: "Artist Not Found | Kalakar.com",
    };
  }


  return {
    title: `${artist.stageName || artist.user.name} | Kalakar.com`,
    description:
      artist.bio ||
      "Book talented artists for your events with Kalakar.com",
  };
}



export default async function ArtistPublicProfilePage({
  params,
}: PageProps) {

  const { artistId } = await params;


  const artist =
    await getArtistPublicProfile(
      artistId
    );


  if (!artist) {
    notFound();
  }
  const similarArtists = await getSimilarArtists( 
  artist.id,
  artist.categoryId,
  artist.city
);


  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-5 py-10 sm:px-8">

        <div className="mx-auto max-w-7xl space-y-8">

          <HeroSection
            artist={artist}
          />


          {/* Future Sprint 12 Sections */}

<div className="grid gap-8 lg:grid-cols-[2fr_1fr]">

  <AboutSection artist={artist} />

  <BookingCard artist={artist} />

</div>

<GallerySection artist={artist} />

<ReviewsSection artist={artist} />

<SimilarArtistsSection artists={similarArtists} />

        </div>

      </main>

      <Footer />

    </>
  );
}