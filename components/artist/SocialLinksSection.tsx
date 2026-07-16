"use client";

import { UseFormRegister } from "react-hook-form";
import { ArtistProfileFormData } from "@/lib/validations/artist";

type Props = {
  register: UseFormRegister<ArtistProfileFormData>;
};

export default function SocialLinksSection({
  register,
}: Props) {
  return (
    <>
      <h2 className="text-xl font-semibold pt-4">
        Social Links
      </h2>

      <input
        {...register("instagram")}
        placeholder="Instagram URL"
        className="w-full rounded-lg border p-3"
      />

      <input
        {...register("youtube")}
        placeholder="YouTube URL"
        className="w-full rounded-lg border p-3"
      />

      <input
        {...register("facebook")}
        placeholder="Facebook URL"
        className="w-full rounded-lg border p-3"
      />

      <input
        {...register("website")}
        placeholder="Website URL"
        className="w-full rounded-lg border p-3"
      />
    </>
  );
}