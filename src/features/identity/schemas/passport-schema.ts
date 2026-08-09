import { z } from "zod";

const optionalUrl = z.union([
  z.literal(""),
  z.string().url("Please enter a valid URL (starting with http:// or https://)"),
]);

export const passportSchema = z.object({
  name: z.string().trim().min(2, "Student Name must be at least 2 characters long.").max(100, "Name is too long."),
  email: z.string().trim().email("Please enter a valid email address."),
  handle: z
    .string()
    .trim()
    .transform((val) => val.replace(/^@+/, ""))
    .pipe(
      z
        .string()
        .min(3, "Identity Handle must be at least 3 characters.")
        .max(40)
        .regex(/^[a-zA-Z0-9_-]+$/, "Handle should contain letters, numbers, hyphens or underscores.")
    ),
  phone: z.string().trim().min(6, "Mobile phone number must contain at least 6 digits."),
  academicDegree: z.string().trim().min(2, "Academic Degree is required."),
  dateOfBirth: z.string().trim().min(5, "Date of Birth is required."),
  bloodGroup: z.string().trim().optional(),
  githubUrl: optionalUrl,
  linkedInUrl: optionalUrl,
  street1: z.string().trim().max(150, "Street address is too long."),
  city: z.string().trim().max(80, "City name is too long."),
  zip: z.string().trim().max(20, "ZIP/Postal Code is too long."),
  country: z.string().trim().min(2, "Country/Region is required."),
});

export type PassportFormValues = z.infer<typeof passportSchema>;
