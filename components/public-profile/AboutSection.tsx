import {
  Briefcase,
  Languages,
  MapPin,
  IndianRupee,
} from "lucide-react";

interface AboutSectionProps {
  artist: {
    bio: string | null;
    experience: number;
    languages: string | null;
    stageName: string | null;
    city: string;
    state: string;
    price: number;

    user: {
      name: string | null;
    };
  };
}

export default function AboutSection({
  artist,
}: AboutSectionProps) {
  const artistName =
    artist.stageName ||
    artist.user.name ||
    "Kalakar Artist";

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900">
          About {artistName}
        </h2>

        <p className="mt-5 leading-8 text-slate-600">
          {artist.bio ||
            "This artist has not added a biography yet."}
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <div className="rounded-xl bg-violet-100 p-3">
            <Briefcase className="h-6 w-6 text-violet-700" />
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Experience
            </p>

            <p className="text-lg font-bold text-slate-900">
              {artist.experience} Years
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <div className="rounded-xl bg-violet-100 p-3">
            <Languages className="h-6 w-6 text-violet-700" />
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Languages
            </p>

            <p className="text-lg font-bold text-slate-900">
              {artist.languages || "Not specified"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <div className="rounded-xl bg-violet-100 p-3">
            <MapPin className="h-6 w-6 text-violet-700" />
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Location
            </p>

            <p className="text-lg font-bold text-slate-900">
              {artist.city}, {artist.state}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <div className="rounded-xl bg-violet-100 p-3">
            <IndianRupee className="h-6 w-6 text-violet-700" />
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Starting Price
            </p>

            <p className="text-lg font-bold text-slate-900">
              ₹{artist.price.toLocaleString("en-IN")}
            </p>
          </div>
        </div>

      </div>

    </section>
  );
}