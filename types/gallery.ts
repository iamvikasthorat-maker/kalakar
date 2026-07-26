export interface GalleryItem {
  id: string;
  artistId: string;
  mediaUrl: string;
  thumbnailUrl: string | null;
  caption: string | null;
  mediaType: "IMAGE" | "VIDEO";
  isCover: boolean;
  displayOrder: number;
  width: number | null;
  height: number | null;
  format: string | null;
  fileSize: number | null;
  duration: number | null;
  publicId: string;
  createdAt: Date;
}