import { ImagePlus } from "lucide-react";

export default function EmptyGallery() {
  return (
    <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white py-20">
      <div className="flex flex-col items-center justify-center text-center">

        <div className="rounded-full bg-purple-100 p-5">
          <ImagePlus className="h-12 w-12 text-purple-600" />
        </div>

        <h2 className="mt-6 text-2xl font-bold text-slate-900">
          No Portfolio Yet
        </h2>

        <p className="mt-2 max-w-md text-slate-500">
          Upload your best photos and videos to impress customers and increase bookings.
        </p>

      </div>
    </div>
  );
}