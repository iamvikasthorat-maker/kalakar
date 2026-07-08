import {
  Mic,
  Music,
  Camera,
  Theater,
  Palette,
  Sparkles,
} from "lucide-react";

const categories = [
  { title: "Singers", count: "320+", icon: Mic },
  { title: "Dancers", count: "280+", icon: Sparkles },
  { title: "Musicians", count: "350+", icon: Music },
  { title: "Actors", count: "150+", icon: Theater },
  { title: "Painters", count: "200+", icon: Palette },
  { title: "Photographers", count: "250+", icon: Camera },
];

export default function Categories() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-10 text-center text-4xl font-bold text-gray-900">
          Popular Categories
        </h2>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="cursor-pointer rounded-2xl border bg-white p-6 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-4 flex justify-center">
                  <Icon className="h-10 w-10 text-purple-600" />
                </div>

                <h3 className="font-semibold">{item.title}</h3>

                <p className="mt-2 text-sm text-gray-500">
                  {item.count} Artists
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}