import { z } from "zod";

export const RecipientTypeEnum = z.enum([
  "UNIVERSITY",
  "SCHOLARSHIP_COMMITTEE",
  "EMPLOYER",
  "RECRUITER",
  "RESEARCH_SUPERVISOR",
  "GOVERNMENT",
  "IMMIGRATION",
  "CLIENT",
  "FRIEND",
  "FAMILY",
  "CUSTOM",
]);
export type RecipientTypeType = z.infer<typeof RecipientTypeEnum>;

export const PermissionTypeEnum = z.enum([
  "VIEW_ONLY",
  "DOWNLOAD",
  "PRINT",
  "WATERMARKED_VIEW",
  "PASSWORD_PROTECTED",
  "TEMPORARY_ACCESS",
  "PERMANENT_ACCESS",
]);
export type PermissionTypeType = z.infer<typeof PermissionTypeEnum>;

export const PackageTypeEnum = z.enum([
  "JOB_PACKAGE",
  "UNIVERSITY_PACKAGE",
  "SCHOLARSHIP_PACKAGE",
  "RESEARCH_PACKAGE",
  "CUSTOM_PACKAGE",
]);
export type PackageTypeType = z.infer<typeof PackageTypeEnum>;

export const shareLinkSchema = z.object({
  title: z.string().min(2, "Share title is required"),
  description: z.string().optional().nullable(),
  targetRecipient: z.string().optional().nullable(),
  recipientType: RecipientTypeEnum.default("EMPLOYER"),
  permissionType: PermissionTypeEnum.default("VIEW_ONLY"),
  slug: z.string().optional().nullable(),

  isPasswordProtected: z.boolean().default(false),
  password: z.string().optional().nullable(),
  accessPin: z.string().optional().nullable(),

  expiresAt: z.coerce.date().optional().nullable(),
  maxViews: z.number().int().min(1).optional().nullable(),

  allowDownload: z.boolean().default(true),
  allowPrint: z.boolean().default(true),
  isWatermarked: z.boolean().default(false),
  watermarkText: z.string().optional().nullable(),
  customMessage: z.string().optional().nullable(),

  allowedModules: z.array(z.string()).default([]),
  packageId: z.string().optional().nullable(),
  isActive: z.boolean().default(true),
  isArchived: z.boolean().default(false),
});

export type ShareLinkValues = z.infer<typeof shareLinkSchema>;

export const sharePackageSchema = z.object({
  title: z.string().min(2, "Package title is required"),
  description: z.string().optional().nullable(),
  packageType: PackageTypeEnum.default("JOB_PACKAGE"),
  includedModules: z.array(z.string()).default([]),
  itemReferences: z.any().default({}),
  tags: z.array(z.string()).default([]),
  isArchived: z.boolean().default(false),
});

export type SharePackageValues = z.infer<typeof sharePackageSchema>;

export const unlockShareSchema = z.object({
  token: z.string().min(1, "Token is required"),
  password: z.string().optional(),
  accessPin: z.string().optional(),
});

export type UnlockShareValues = z.infer<typeof unlockShareSchema>;

export const shareQuerySchema = z.object({
  search: z.string().optional(),
  recipientType: RecipientTypeEnum.optional(),
  permissionType: PermissionTypeEnum.optional(),
  isActive: z.boolean().optional(),
  isArchived: z.boolean().optional().default(false),
  sortBy: z.enum(["newest", "views", "title", "oldest"]).optional().default("newest"),
  page: z.number().int().min(1).optional().default(1),
  limit: z.number().int().min(1).max(100).optional().default(30),
});

export type ShareQueryValues = z.infer<typeof shareQuerySchema>;
