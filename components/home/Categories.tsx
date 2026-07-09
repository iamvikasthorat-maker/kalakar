import {
  Mic,
  Music,
  Camera,
  Theater,
  Palette,
  Sparkles,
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

export default async function Categories() {
  const categories = await getCategories();

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-10 text-center text-4xl font-bold text-gray-900">
          Popular Categories
        </h2>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => {
            const Icon = icons[category.name] || Sparkles;

            return (
              <div
                key={category.id}
                className="cursor-pointer rounded-2xl border bg-white p-6 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-4 flex justify-center">
                  <Icon className="h-10 w-10 text-purple-600" />
                </div>

                <h3 className="font-semibold">{category.name}</h3>

                <p className="mt-2 text-sm text-gray-500">
                  {category._count.artists} Artists
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}