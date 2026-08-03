import { z } from "zod";

export const SkillCategoryEnum = z.enum([
  "PROGRAMMING",
  "FRAMEWORKS",
  "LIBRARIES",
  "DATABASES",
  "CLOUD",
  "DEVOPS",
  "CYBER_SECURITY",
  "NETWORKING",
  "ARTIFICIAL_INTELLIGENCE",
  "MACHINE_LEARNING",
  "DEEP_LEARNING",
  "DATA_SCIENCE",
  "SOFTWARE_ENGINEERING",
  "UI_UX",
  "DESIGN",
  "PROJECT_MANAGEMENT",
  "COMMUNICATION",
  "LEADERSHIP",
  "RESEARCH",
  "LANGUAGES",
  "CUSTOM",
]);
export type SkillCategoryType = z.infer<typeof SkillCategoryEnum>;

export const SkillLevelEnum = z.enum([
  "BEGINNER",
  "INTERMEDIATE",
  "ADVANCED",
  "EXPERT",
  "PROFESSIONAL",
  "CUSTOM",
]);
export type SkillLevelType = z.infer<typeof SkillLevelEnum>;

export const EvidenceTypeEnum = z.enum([
  "CERTIFICATE",
  "PROJECT",
  "RESEARCH_PAPER",
  "PUBLICATION",
  "ACADEMIC_RECORD",
  "COURSE",
  "EXPERIENCE",
  "GITHUB_REPOSITORY",
  "GITLAB_REPOSITORY",
  "PORTFOLIO",
  "AWARD",
  "COMPETITION",
  "CUSTOM_EVIDENCE",
]);
export type EvidenceTypeType = z.infer<typeof EvidenceTypeEnum>;

export const VerificationStatusEnum = z.enum([
  "UNVERIFIED",
  "PENDING",
  "VERIFIED",
  "REJECTED",
]);
export type VerificationStatusType = z.infer<typeof VerificationStatusEnum>;

export const VisibilityEnum = z.enum(["PUBLIC", "PRIVATE", "UNLISTED"]);
export type VisibilityType = z.infer<typeof VisibilityEnum>;

export const skillEvidenceSchema = z.object({
  evidenceType: EvidenceTypeEnum.default("PROJECT"),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional().nullable(),
  url: z.string().url("Invalid URL").or(z.literal("")).optional().nullable(),
  issuer: z.string().optional().nullable(),
  date: z.coerce.date().optional().nullable(),
  referenceId: z.string().optional().nullable(),
  verificationBadge: z.string().optional().nullable(),
  relationshipStrength: z.number().int().min(0).max(100).default(85),
});

export type SkillEvidenceValues = z.infer<typeof skillEvidenceSchema>;

export const skillSchema = z.object({
  name: z.string().min(1, "Skill name is required"),
  category: SkillCategoryEnum.default("PROGRAMMING"),
  subcategory: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  level: SkillLevelEnum.default("INTERMEDIATE"),
  yearsOfExperience: z.number().min(0).default(1),
  confidenceScore: z.number().int().min(0).max(100).default(80),
  verificationStatus: VerificationStatusEnum.default("UNVERIFIED"),
  isFeatured: z.boolean().default(false),
  isPinned: z.boolean().default(false),
  visibility: VisibilityEnum.default("PUBLIC"),
  tags: z.array(z.string()).default([]),
  notes: z.string().optional().nullable(),
  evidences: z.array(skillEvidenceSchema).default([]),
  isArchived: z.boolean().default(false),
});

export type SkillValues = z.infer<typeof skillSchema>;

export const skillQuerySchema = z.object({
  search: z.string().optional(),
  category: SkillCategoryEnum.optional(),
  level: SkillLevelEnum.optional(),
  verificationStatus: VerificationStatusEnum.optional(),
  isFeatured: z.boolean().optional(),
  isPinned: z.boolean().optional(),
  isArchived: z.boolean().optional().default(false),
  sortBy: z.enum(["name", "confidence", "evidenceCount", "newest", "oldest"]).optional().default("confidence"),
  page: z.number().int().min(1).optional().default(1),
  limit: z.number().int().min(1).max(100).optional().default(30),
});

export type SkillQueryValues = z.infer<typeof skillQuerySchema>;
