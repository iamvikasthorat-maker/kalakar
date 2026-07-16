"use client";

import { useEffect, useState } from "react";
import {
  useForm,
  SubmitHandler,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  artistProfileSchema,
  ArtistProfileFormData,
} from "@/lib/validations/artist";

import BasicInfoSection from "./BasicInfoSection";
import LocationSection from "./LocationSection";
import PricingSection from "./PricingSection";
import SocialLinksSection from "./SocialLinksSection";
import SubmitButton from "./SubmitButton";

type Category = {
  id: string;
  name: string;
};

interface Props {
  categories: Category[];
}

export default function ArtistProfileForm({
  categories,
}: Props) {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ArtistProfileFormData>({
    resolver: zodResolver(artistProfileSchema),
    defaultValues: {
      stageName: "",
      categoryId: "",
      bio: "",
      city: "",
      state: "",
      languages: "",
      experience: 0,
      price: 0,
      instagram: "",
      youtube: "",
      facebook: "",
      website: "",
    },
  });

  useEffect(() => {
    async function loadProfile() {
      try {
        const response = await fetch("/api/artist/profile");

        if (!response.ok) return;

        const artist = await response.json();

        if (!artist) return;

        reset({
          stageName: artist.stageName ?? "",
          categoryId: artist.categoryId ?? "",
          bio: artist.bio ?? "",
          city: artist.city ?? "",
          state: artist.state ?? "",
          languages: artist.languages ?? "",
          experience: artist.experience ?? 0,
          price: artist.price ?? 0,
          instagram: artist.instagram ?? "",
          youtube: artist.youtube ?? "",
          facebook: artist.facebook ?? "",
          website: artist.website ?? "",
        });
      } catch (error) {
        console.error(error);
      }
    }

    loadProfile();
  }, [reset]);

  const onSubmit: SubmitHandler<ArtistProfileFormData> = async (
    data
  ) => {
    setLoading(true);

    try {
      const response = await fetch("/api/artist/profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Failed to save profile"
        );
      }

      alert("Profile saved successfully!");
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >
      <BasicInfoSection
        register={register}
        errors={errors}
        categories={categories}
      />

      <LocationSection
        register={register}
        errors={errors}
      />

      <PricingSection
        register={register}
        errors={errors}
      />

      <SocialLinksSection
        register={register}
      />

      <div className="pt-4">
        <SubmitButton loading={loading} />
      </div>
    </form>
  );
}