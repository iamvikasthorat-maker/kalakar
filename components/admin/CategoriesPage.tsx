"use client";

import { useState } from "react";

import AddCategoryModal from "./AddCategoryModal";

interface Category {
  id: string;
  name: string;
  slug: string;
  createdAt: Date;
  _count: {
    artists: number;
  };
}

interface Props {
  categories: Category[];
}

export default function CategoriesPage({
  categories,
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="space-y-8">

        <div className="flex items-center justify-between">

          <div>

            <h1 className="text-4xl font-bold">
              Categories
            </h1>

            <p className="mt-2 text-slate-500">
              Manage artist categories.
            </p>

          </div>

          <button
            onClick={() => setOpen(true)}
            className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700"
          >
            + Add Category
          </button>

        </div>

        <div className="overflow-hidden rounded-2xl bg-white shadow">

          <table className="w-full">

            <thead className="bg-slate-100">

              <tr>

                <th className="px-6 py-4 text-left">
                  Name
                </th>

                <th className="px-6 py-4 text-left">
                  Slug
                </th>

                <th className="px-6 py-4 text-left">
                  Artists
                </th>

                <th className="px-6 py-4 text-left">
                  Created
                </th>

              </tr>

            </thead>

            <tbody>

              {categories.length === 0 ? (

                <tr>

                  <td
                    colSpan={4}
                    className="py-10 text-center text-slate-500"
                  >
                    No categories found.
                  </td>

                </tr>

              ) : (

                categories.map((category) => (

                  <tr
                    key={category.id}
                    className="border-t hover:bg-slate-50"
                  >

                    <td className="px-6 py-4 font-medium">
                      {category.name}
                    </td>

                    <td className="px-6 py-4">
                      {category.slug}
                    </td>

                    <td className="px-6 py-4">
                      {category._count.artists}
                    </td>

                    <td className="px-6 py-4">
                      {new Date(
                        category.createdAt
                      ).toLocaleDateString("en-IN")}
                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

      <AddCategoryModal
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}