import Link from "next/link";
import {
  Camera,
  Mic,
  Music,
  Palette,
  Sparkles,
  Theater,
} from "lucide-react";
import { getCategories } from "@/lib/services/category.service";

const icons: Record<string, React.ElementType> = {
  Singers: Mic,
  Dancers: Sparkles,
  Musicians: Music,
  Actors: Theater,
  Painters: Palette,
  Photographers: Camera,
};

const colorSets = [
  "bg-violet-50 text-violet-700 ring-violet-100",
  "bg-rose-50 text-rose-600 ring-rose-100",
  "bg-indigo-50 text-indigo-700 ring-indigo-100",
  "bg-amber-50 text-amber-600 ring-amber-100",
  "bg-fuchsia-50 text-fuchsia-700 ring-fuchsia-100",
  "bg-sky-50 text-sky-700 ring-sky-100",
];

export default async function Categories() {
  const categories = await getCategories();

  return (
    <section id="categories" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-violet-700">Discover talent</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Popular Categories
          </h2>
          <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-gradient-to-r from-violet-700 to-fuchsia-500" />
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category, index) => {
            const Icon = icons[category.name] || Sparkles;
            const colorSet = colorSets[index % colorSets.length];

            return (
              <Link
                key={category.id}
                href={`/artists?category=${encodeURIComponent(category.name)}`}
                className={`group rounded-2xl p-5 text-center ring-1 transition duration-300 hover:-translate-y-1 hover:shadow-lg ${colorSet}`}
              >
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 shadow-sm transition group-hover:scale-110">
                  <Icon size={25} strokeWidth={1.8} />
                </span>
                <h3 className="mt-4 text-sm font-extrabold text-slate-900">{category.name}</h3>
                <p className="mt-1 text-xs text-slate-500">{category._count.artists}+ artists</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
