import { MessageSquare, Star } from "lucide-react";

interface Props {
  review: {
    rating: number;
    comment: string | null;
    customer: {
      name: string | null;
    };
  } | null;
}

export default function LatestReview({ review }: Props) {
  if (!review) {
    return (
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-6 py-5">
          <h3 className="text-lg font-bold text-slate-900">
            Latest Review
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Your most recent customer feedback
          </p>
        </div>

        <div className="flex h-56 flex-col items-center justify-center px-6 text-center">
          <div className="mb-4 rounded-2xl bg-slate-100 p-4">
            <MessageSquare className="h-8 w-8 text-slate-400" />
          </div>

          <h4 className="font-semibold text-slate-900">
            No Reviews Yet
          </h4>

          <p className="mt-2 text-sm text-slate-500">
            Reviews from your customers will appear here.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* Header */}
      <div className="border-b border-slate-100 px-6 py-5">
        <h3 className="text-lg font-bold text-slate-900">
          Latest Review
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          Your newest customer review
        </p>
      </div>

      <div className="p-6">
        {/* Customer */}
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-lg font-bold text-white">
            {(review.customer.name ?? "C")
              .charAt(0)
              .toUpperCase()}
          </div>

          <div>
            <h4 className="font-semibold text-slate-900">
              {review.customer.name ?? "Customer"}
            </h4>

            <div className="mt-2 flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className={`h-4 w-4 ${
                    index < review.rating
                      ? "fill-amber-400 text-amber-400"
                      : "text-slate-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Review */}
        <div className="mt-6 rounded-2xl bg-slate-50 p-5">
          <MessageSquare className="mb-3 h-5 w-5 text-indigo-600" />

          <p className="leading-7 text-slate-600 italic">
            {review.comment ?? "No review comment provided."}
          </p>
        </div>
      </div>
    </section>
  );
}