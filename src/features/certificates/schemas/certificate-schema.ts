import { z } from "zod";

export const CertificateCategoryEnum = z.enum([
  "PROFESSIONAL",
  "COURSE",
  "WORKSHOP",
  "TRAINING",
  "BOOTCAMP",
  "COMPETITION",
  "HACKATHON",
  "SEMINAR",
  "WEBINAR",
  "LICENSE",
  "CUSTOM",
]);
export type CertificateCategoryType = z.infer<typeof CertificateCategoryEnum>;

export const CertificateLevelEnum = z.enum([
  "BEGINNER",
  "INTERMEDIATE",
  "ADVANCED",
  "EXPERT",
]);
export type CertificateLevelType = z.infer<typeof CertificateLevelEnum>;

export const CertificateStatusEnum = z.enum([
  "ACTIVE",
  "EXPIRED",
  "REVOKED",
  "PENDING",
]);
export type CertificateStatusType = z.infer<typeof CertificateStatusEnum>;

export const VerificationStatusEnum = z.enum([
  "UNVERIFIED",
  "PENDING",
  "VERIFIED",
  "REJECTED",
]);
export type VerificationStatusType = z.infer<typeof VerificationStatusEnum>;

export const VisibilityEnum = z.enum(["PUBLIC", "PRIVATE", "UNLISTED"]);
export type VisibilityType = z.infer<typeof VisibilityEnum>;

export const certificateRecordSchema = z
  .object({
    title: z.string().min(2, "Certificate title must be at least 2 characters"),
    certificateNumber: z.string().optional().nullable(),
    credentialId: z.string().optional().nullable(),
    issuer: z.string().min(1, "Issuer name is required"),
    issuerLogo: z.string().url("Invalid logo URL").or(z.literal("")).optional().nullable(),
    issueDate: z.coerce.date({ message: "Issue date is required" }),
    expiryDate: z.coerce.date().optional().nullable(),
    noExpiration: z.boolean().default(true),
    category: CertificateCategoryEnum.default("PROFESSIONAL"),
    level: CertificateLevelEnum.default("INTERMEDIATE"),
    skills: z.array(z.string()).optional().default([]),
    description: z.string().optional().nullable(),
    verificationUrl: z.string().url("Invalid verification URL").or(z.literal("")).optional().nullable(),
    verificationId: z.string().optional().nullable(),
    qrCodeUrl: z.string().optional().nullable(),
    certificatePdf: z.string().url("Invalid PDF URL").or(z.literal("")).optional().nullable(),
    certificateImage: z.string().url("Invalid image URL").or(z.literal("")).optional().nullable(),
    certificateHash: z.string().optional().nullable(),
    tags: z.array(z.string()).optional().default([]),
    notes: z.string().optional().nullable(),
    visibility: VisibilityEnum.default("PUBLIC"),
    status: CertificateStatusEnum.default("ACTIVE"),
    verificationStatus: VerificationStatusEnum.default("UNVERIFIED"),
    isArchived: z.boolean().default(false),
  })
  .refine(
    (data) => {
      if (!data.noExpiration && data.expiryDate && data.issueDate) {
        return new Date(data.expiryDate).getTime() >= new Date(data.issueDate).getTime();
      }
      return true;
    },
    {
      message: "Expiry date cannot be earlier than issue date",
      path: ["expiryDate"],
    }
  );

export type CertificateRecordValues = z.infer<typeof certificateRecordSchema>;

export const certificateQuerySchema = z.object({
  search: z.string().optional(),
  category: CertificateCategoryEnum.optional(),
  issuer: z.string().optional(),
  level: CertificateLevelEnum.optional(),
  status: CertificateStatusEnum.optional(),
  verificationStatus: VerificationStatusEnum.optional(),
  isArchived: z.boolean().optional().default(false),
  sortBy: z.enum(["newest", "oldest", "issuer", "title", "issueDate", "expiryDate"]).optional().default("newest"),
  page: z.number().int().min(1).optional().default(1),
  limit: z.number().int().min(1).max(100).optional().default(20),
});

export type CertificateQueryValues = z.infer<typeof certificateQuerySchema>;
