import Image from "next/image";
import { Star } from "lucide-react";

interface Props {
  artist: {
    rating: number;
    totalReviews: number;
    reviews: {
      id: string;
      rating: number;
      comment: string | null;
      createdAt: Date;
      customer: {
        name: string | null;
        imageUrl: string | null;
      };
    }[];
  };
}

export default function ReviewsSection({
  artist,
}: Props) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

      <div className="mb-8 flex items-center justify-between">

        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Reviews
          </h2>

          <p className="mt-2 text-slate-500">
            What customers say about this artist
          </p>
        </div>

        <div className="text-right">
          <div className="flex items-center justify-end gap-2">
            <Star
              size={20}
              className="fill-yellow-400 text-yellow-400"
            />

            <span className="text-2xl font-bold">
              {artist.rating.toFixed(1)}
            </span>
          </div>

          <p className="text-sm text-slate-500">
            {artist.totalReviews} Reviews
          </p>
        </div>

      </div>

      {artist.reviews.length === 0 ? (
        <div className="rounded-2xl border border-dashed p-10 text-center text-slate-500">
          No reviews yet.
        </div>
      ) : (
        <div className="space-y-5">
          {artist.reviews.map((review) => (
            <div
              key={review.id}
              className="rounded-2xl border border-slate-200 p-5"
            >
              <div className="flex items-center gap-4">

                {review.customer.imageUrl ? (
                  <Image
                    src={review.customer.imageUrl}
                    alt={review.customer.name || "Customer"}
                    width={48}
                    height={48}
                    className="rounded-full"
                  />
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-600 font-bold text-white">
                    {(review.customer.name || "U").charAt(0)}
                  </div>
                )}

                <div className="flex-1">

                  <h3 className="font-semibold">
                    {review.customer.name || "Anonymous"}
                  </h3>

                  <div className="mt-1 flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={
                          i < review.rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-slate-300"
                        }
                      />
                    ))}
                  </div>

                </div>

              </div>

              {review.comment && (
                <p className="mt-4 leading-7 text-slate-600">
                  {review.comment}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

    </section>
  );
}