"use client";

import { UseFormRegister, FieldErrors } from "react-hook-form";
import { ArtistProfileFormData } from "@/lib/validations/artist";

type Props = {
  register: UseFormRegister<ArtistProfileFormData>;
  errors: FieldErrors<ArtistProfileFormData>;
};

export default function LocationSection({
  register,
  errors,
}: Props) {
  return (
    <>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block mb-2 font-medium">
            City
          </label>

          <input
            {...register("city")}
            className="w-full rounded-lg border p-3"
          />

          {errors.city && (
            <p className="mt-1 text-sm text-red-500">
              {errors.city.message}
            </p>
          )}
        </div>

        <div>
          <label className="block mb-2 font-medium">
            State
          </label>

          <input
            {...register("state")}
            className="w-full rounded-lg border p-3"
          />

          {errors.state && (
            <p className="mt-1 text-sm text-red-500">
              {errors.state.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="block mb-2 font-medium">
          Languages
        </label>

        <input
          {...register("languages")}
          placeholder="Hindi, English"
          className="w-full rounded-lg border p-3"
        />

        {errors.languages && (
          <p className="mt-1 text-sm text-red-500">
            {errors.languages.message}
          </p>
        )}
      </div>
    </>
  );
}