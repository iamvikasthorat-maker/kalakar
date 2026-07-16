"use client";

import { UseFormRegister, FieldErrors } from "react-hook-form";
import { ArtistProfileFormData } from "@/lib/validations/artist";

type Props = {
  register: UseFormRegister<ArtistProfileFormData>;
  errors: FieldErrors<ArtistProfileFormData>;
};

export default function PricingSection({
  register,
  errors,
}: Props) {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div>
        <label className="block mb-2 font-medium">
          Experience (Years)
        </label>

        <input
          type="number"
          {...register("experience", {
            valueAsNumber: true,
          })}
          className="w-full rounded-lg border p-3"
        />

        {errors.experience && (
          <p className="mt-1 text-sm text-red-500">
            {errors.experience.message}
          </p>
        )}
      </div>

      <div>
        <label className="block mb-2 font-medium">
          Starting Price (₹)
        </label>

        <input
          type="number"
          {...register("price", {
            valueAsNumber: true,
          })}
          className="w-full rounded-lg border p-3"
        />

        {errors.price && (
          <p className="mt-1 text-sm text-red-500">
            {errors.price.message}
          </p>
        )}
      </div>
    </div>
  );
}