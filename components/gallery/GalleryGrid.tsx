import GalleryCard from "./GalleryCard";
import EmptyGallery from "./EmptyGallery";
import { GalleryItem } from "@/types/gallery";

interface GalleryGridProps {
  items: GalleryItem[];
}

export default function GalleryGrid({
  items,
}: GalleryGridProps) {

  if (items.length === 0) {
    return <EmptyGallery />;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((item) => (
        <GalleryCard
          key={item.id}
          item={item}
        />
      ))}
    </div>
  );
}