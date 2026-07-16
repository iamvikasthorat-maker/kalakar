import { z } from "zod";

export const artistProfileSchema = z.object({
  stageName: z
    .string()
    .min(2, "Stage name must be at least 2 characters"),

  categoryId: z
    .string()
    .min(1, "Please select a category"),

  bio: z
    .string()
    .min(20, "Bio should be at least 20 characters"),

  city: z
    .string()
    .min(2, "City is required"),

  state: z
    .string()
    .min(2, "State is required"),

  languages: z
    .string()
    .min(2, "Languages are required"),

  experience: z.coerce
    .number()
    .min(0, "Experience must be 0 or more"),

  price: z.coerce
    .number()
    .min(1, "Price must be greater than 0"),

  instagram: z.string().optional(),

  youtube: z.string().optional(),

  facebook: z.string().optional(),

  website: z.string().optional(),
});

// Use INPUT type for react-hook-form
export type ArtistProfileFormData = z.input<
  typeof artistProfileSchema
>;

// Optional: use this elsewhere if you need parsed values
export type ArtistProfile = z.output<
  typeof artistProfileSchema
>;