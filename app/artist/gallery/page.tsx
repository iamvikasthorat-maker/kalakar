import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import GalleryHeader from "@/components/gallery/GalleryHeader";
import GalleryToolbar from "@/components/gallery/GalleryToolbar";
import GalleryEmptyState from "@/components/gallery/GalleryEmptyState";

import {
  getArtistByClerkId,
  getArtistGallery,
} from "@/lib/services/gallery";

export default async function GalleryPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const artist = await getArtistByClerkId(userId);

  if (!artist) {
    return (
      <DashboardLayout
        title="Gallery"
        subtitle="Manage your portfolio"
      >
        <div className="rounded-xl border bg-white p-10 text-center">
          <h2 className="text-2xl font-bold">
            Artist profile not found
          </h2>

          <p className="mt-3 text-slate-500">
            Complete your artist profile first.
          </p>
        </div>
      </DashboardLayout>
    );
  }

  const gallery = await getArtistGallery(
    artist.id
  );

  const imageCount = gallery.filter(
  (item) => item.mediaType === "IMAGE"
  ).length;

  const videoCount = gallery.filter(
  (item) => item.mediaType === "VIDEO"
  ).length;

  return (
  <DashboardLayout
    title="Gallery Manager"
    subtitle="Upload photos and videos"
  >
    <GalleryHeader
      total={gallery.length}
      images={imageCount}
      videos={videoCount}
    />

    <GalleryToolbar />

    {gallery.length === 0 ? (
      <GalleryEmptyState />
    ) : (
      <GalleryGrid items={gallery} />
    )}
  </DashboardLayout>
);
}