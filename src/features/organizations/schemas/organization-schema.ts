import { z } from "zod";

export const organizationCategoryEnum = z.enum([
  "UNIVERSITY_COLLEGE",
  "COMPANY_EMPLOYER",
  "ONLINE_PLATFORM",
  "CERTIFICATION_BODY",
  "OTHER",
]);

export const organizationSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Organization name is required"),
  code: z.string().optional().nullable(),
  logoUrl: z.string().url("Invalid logo URL").or(z.literal("")).optional().nullable(),
  websiteUrl: z.string().url("Invalid website URL").or(z.literal("")).optional().nullable(),
  category: organizationCategoryEnum.default("OTHER"),
  country: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  isVerified: z.boolean().default(false),
});

export type OrganizationValues = z.infer<typeof organizationSchema>;
