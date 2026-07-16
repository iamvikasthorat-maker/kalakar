"use client";

import { UseFormRegister, FieldErrors } from "react-hook-form";
import { ArtistProfileFormData } from "@/lib/validations/artist";

type Category = {
  id: string;
  name: string;
};

type Props = {
  register: UseFormRegister<ArtistProfileFormData>;
  errors: FieldErrors<ArtistProfileFormData>;
  categories: Category[];
};

export default function BasicInfoSection({
  register,
  errors,
  categories,
}: Props) {
  return (
    <>
      <div>
        <label className="block mb-2 font-medium">
          Stage Name
        </label>

        <input
          {...register("stageName")}
          placeholder="Enter your stage name"
          className="w-full rounded-lg border p-3"
        />

        {errors.stageName && (
          <p className="mt-1 text-sm text-red-500">
            {errors.stageName.message}
          </p>
        )}
      </div>

      <div>
        <label className="block mb-2 font-medium">
          Category
        </label>

        <select
          {...register("categoryId")}
          className="w-full rounded-lg border p-3"
        >
          <option value="">Select Category</option>

          {categories.map((category) => (
            <option
              key={category.id}
              value={category.id}
            >
              {category.name}
            </option>
          ))}
        </select>

        {errors.categoryId && (
          <p className="mt-1 text-sm text-red-500">
            {errors.categoryId.message}
          </p>
        )}
      </div>

      <div>
        <label className="block mb-2 font-medium">
          Bio
        </label>

        <textarea
          rows={5}
          {...register("bio")}
          placeholder="Tell people about yourself..."
          className="w-full rounded-lg border p-3"
        />

        {errors.bio && (
          <p className="mt-1 text-sm text-red-500">
            {errors.bio.message}
          </p>
        )}
      </div>
    </>
  );
}