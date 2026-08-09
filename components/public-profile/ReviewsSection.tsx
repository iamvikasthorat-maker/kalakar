import Image from "next/image";
import { BadgeCheck, Star } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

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

export default function ReviewsSection({ artist }: Props) {
  const ratingCounts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: artist.reviews.filter((r) => r.rating === star).length,
  }));

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">
          Customer Reviews
        </h2>

        <p className="mt-2 text-slate-500">
          Genuine feedback from verified customers.
        </p>
      </div>

      {/* Rating Distribution */}

      {artist.totalReviews > 0 && (
        <div className="mb-10 grid gap-8 lg:grid-cols-[220px_1fr]">
          <div className="rounded-2xl bg-violet-50 p-6 text-center">
            <div className="flex justify-center">
              <Star
                size={34}
                className="fill-yellow-400 text-yellow-400"
              />
            </div>

            <h3 className="mt-3 text-5xl font-black text-slate-900">
              {artist.rating.toFixed(1)}
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Based on {artist.totalReviews} verified review
              {artist.totalReviews !== 1 ? "s" : ""}
            </p>
          </div>

          <div className="space-y-4">
            {ratingCounts.map(({ star, count }) => {
              const percentage =
                artist.totalReviews === 0
                  ? 0
                  : (count / artist.totalReviews) * 100;

              return (
                <div
                  key={star}
                  className="flex items-center gap-4"
                >
                  <div className="flex w-16 items-center gap-1 font-semibold">
                    {star}
                    <Star
                      size={14}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  </div>

                  <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-yellow-400 to-amber-500 transition-all duration-700"
                      style={{
                        width: `${percentage}%`,
                      }}
                    />
                  </div>

                  <div className="w-10 text-right text-sm font-medium text-slate-600">
                    {count}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Empty State */}

      {artist.reviews.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center">
          <Star
            size={44}
            className="mx-auto mb-4 text-yellow-400"
          />

          <h3 className="text-lg font-semibold text-slate-900">
            No reviews yet
          </h3>

          <p className="mt-2 text-slate-500">
            This artist hasn't received any reviews yet.
            Be the first customer to share your experience after booking.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {artist.reviews.map((review) => (
            <div
              key={review.id}
              className="rounded-2xl border border-slate-200 p-6 transition-all hover:border-violet-200 hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                {review.customer.imageUrl ? (
                  <Image
                    src={review.customer.imageUrl}
                    alt={review.customer.name || "Customer"}
                    width={52}
                    height={52}
                    className="rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-13 w-13 items-center justify-center rounded-full bg-violet-600 text-lg font-bold text-white">
                    {(review.customer.name || "U")
                      .charAt(0)
                      .toUpperCase()}
                  </div>
                )}

                <div className="flex-1">
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {review.customer.name || "Anonymous"}
                      </h3>

                      <p className="text-sm text-slate-400">
                        {formatDistanceToNow(
                          new Date(review.createdAt),
                          {
                            addSuffix: true,
                          }
                        )}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                      <BadgeCheck size={14} />
                      Verified Booking
                    </div>
                  </div>

                  <div className="mt-4 flex">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        size={18}
                        className={
                          index < review.rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-slate-300"
                        }
                      />
                    ))}
                  </div>

                  {review.comment && (
                    <p className="mt-4 leading-8 text-slate-600">
                      {review.comment}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}