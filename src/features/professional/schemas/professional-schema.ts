import { z } from "zod";

export const ProfilePlatformEnum = z.enum([
  "GITHUB",
  "GITLAB",
  "BITBUCKET",
  "LINKEDIN",
  "GOOGLE_SCHOLAR",
  "RESEARCHGATE",
  "ORCID",
  "KAGGLE",
  "HUGGING_FACE",
  "STACK_OVERFLOW",
  "MEDIUM",
  "DEV_TO",
  "HASHNODE",
  "BEHANCE",
  "DRIBBBLE",
  "FIGMA",
  "DOCKER_HUB",
  "NPM",
  "PYPI",
  "GOOGLE_PLAY",
  "APPLE_APP_STORE",
  "YOUTUBE",
  "X_TWITTER",
  "PERSONAL_WEBSITE",
  "CUSTOM",
]);
export type ProfilePlatformType = z.infer<typeof ProfilePlatformEnum>;

export const ProfileGroupEnum = z.enum([
  "DEVELOPMENT",
  "RESEARCH",
  "DESIGN",
  "LEARNING",
  "COMMUNITY",
  "CAREER",
  "BUSINESS",
  "CUSTOM",
]);
export type ProfileGroupType = z.infer<typeof ProfileGroupEnum>;

export const VerificationStatusEnum = z.enum([
  "UNVERIFIED",
  "PENDING",
  "VERIFIED",
  "REJECTED",
]);
export type VerificationStatusType = z.infer<typeof VerificationStatusEnum>;

export const VisibilityEnum = z.enum(["PUBLIC", "PRIVATE", "UNLISTED"]);
export type VisibilityType = z.infer<typeof VisibilityEnum>;

export const professionalProfileSchema = z.object({
  platform: ProfilePlatformEnum.default("GITHUB"),
  customPlatformName: z.string().optional().nullable(),
  username: z.string().min(1, "Username is required"),
  displayName: z.string().optional().nullable(),
  profileUrl: z.string().url("Invalid profile URL"),
  avatarUrl: z.string().url("Invalid avatar URL").or(z.literal("")).optional().nullable(),
  bio: z.string().optional().nullable(),
  group: ProfileGroupEnum.default("DEVELOPMENT"),
  followers: z.number().int().min(0).default(0),
  following: z.number().int().min(0).default(0),
  repositories: z.number().int().min(0).default(0),
  stars: z.number().int().min(0).default(0),
  publications: z.number().int().min(0).default(0),
  projects: z.number().int().min(0).default(0),
  skills: z.array(z.string()).default([]),
  verificationStatus: VerificationStatusEnum.default("UNVERIFIED"),
  verificationBadge: z.string().optional().nullable(),
  visibility: VisibilityEnum.default("PUBLIC"),
  isFeatured: z.boolean().default(false),
  isPinned: z.boolean().default(false),
  isFavorite: z.boolean().default(false),
  sortOrder: z.number().int().default(0),
  tags: z.array(z.string()).default([]),
  notes: z.string().optional().nullable(),
  isArchived: z.boolean().default(false),
});

export type ProfessionalProfileValues = z.infer<typeof professionalProfileSchema>;

export const professionalQuerySchema = z.object({
  search: z.string().optional(),
  platform: ProfilePlatformEnum.optional(),
  group: ProfileGroupEnum.optional(),
  verificationStatus: VerificationStatusEnum.optional(),
  isFeatured: z.boolean().optional(),
  isPinned: z.boolean().optional(),
  isFavorite: z.boolean().optional(),
  isArchived: z.boolean().optional().default(false),
  sortBy: z.enum(["order", "platform", "followers", "stars", "newest", "oldest"]).optional().default("order"),
  page: z.number().int().min(1).optional().default(1),
  limit: z.number().int().min(1).max(100).optional().default(30),
});

export type ProfessionalQueryValues = z.infer<typeof professionalQuerySchema>;
