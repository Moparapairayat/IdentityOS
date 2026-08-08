import { z } from "zod";

const optionalUrl = z.union([z.literal(""), z.string().url("Enter a valid URL.")]);

export const profileSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(120),
  email: z.string().trim().email("Enter a valid email address."),
  handle: z
    .string()
    .trim()
    .transform((val) => val.replace(/^@+/, ""))
    .pipe(
      z
        .string()
        .min(3, "Use at least 3 characters.")
        .max(40)
        .regex(/^[a-zA-Z0-9_-]+$/, "Use letters, numbers, hyphens, and underscores only.")
    ),
  headline: z.string().trim().max(160),
  bio: z.string().trim().max(1_500),
  location: z.string().trim().max(120),
  phone: z.string().trim().max(40),
  image: optionalUrl,
  website: optionalUrl,
  linkedIn: optionalUrl,
  github: optionalUrl,
  languages: z.array(z.string().trim().min(1).max(60)).max(12),
  isPublic: z.boolean(),
});
export type ProfileValues = z.infer<typeof profileSchema>;
