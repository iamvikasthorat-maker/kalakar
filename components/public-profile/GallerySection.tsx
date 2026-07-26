import Image from "next/image";

interface Props {
  artist: {
    galleries: {
      id: string;
      mediaType: "IMAGE" | "VIDEO";
      mediaUrl: string;
      thumbnailUrl: string | null;
      caption: string | null;
      isCover: boolean;
    }[];
  };
}

export default function GallerySection({
  artist,
}: Props) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Portfolio
          </h2>

          <p className="mt-1 text-slate-500">
            Images and videos uploaded by the artist.
          </p>
        </div>

        <span className="rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
          {artist.galleries.length} Items
        </span>
      </div>

      {artist.galleries.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center text-slate-500">
          No portfolio uploaded yet.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {artist.galleries.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border bg-white shadow-sm"
            >
              <div className="relative aspect-square">
                {item.mediaType === "IMAGE" ? (
                  <Image
                    src={item.thumbnailUrl || item.mediaUrl}
                    alt={item.caption ?? "Gallery"}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <video
                    src={item.mediaUrl}
                    controls
                    className="h-full w-full object-cover"
                  />
                )}
              </div>

              {item.caption && (
                <div className="p-3 text-sm text-slate-600">
                  {item.caption}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}