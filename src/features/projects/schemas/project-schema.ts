import { z } from "zod";

export const ProjectTypeEnum = z.enum([
  "SOFTWARE",
  "ACADEMIC",
  "RESEARCH",
  "PROFESSIONAL",
  "OPEN_SOURCE",
  "CLIENT",
  "PERSONAL",
  "CUSTOM",
]);
export type ProjectTypeType = z.infer<typeof ProjectTypeEnum>;

export const ProjectCategoryEnum = z.enum([
  "SOFTWARE",
  "WEB_APPLICATION",
  "MOBILE_APPLICATION",
  "DESKTOP_APPLICATION",
  "AI_PROJECT",
  "MACHINE_LEARNING",
  "DEEP_LEARNING",
  "RESEARCH",
  "CYBER_SECURITY",
  "DATA_SCIENCE",
  "CLOUD",
  "DEVOPS",
  "IOT",
  "BLOCKCHAIN",
  "GAME_DEVELOPMENT",
  "AUTOMATION",
  "CUSTOM",
]);
export type ProjectCategoryType = z.infer<typeof ProjectCategoryEnum>;

export const ProjectStatusEnum = z.enum([
  "PLANNING",
  "DEVELOPMENT",
  "TESTING",
  "DEPLOYMENT",
  "COMPLETED",
  "MAINTENANCE",
  "ON_HOLD",
  "ARCHIVED",
  "DEPRECATED",
]);
export type ProjectStatusType = z.infer<typeof ProjectStatusEnum>;

export const ProjectPriorityEnum = z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]);
export type ProjectPriorityType = z.infer<typeof ProjectPriorityEnum>;

export const ProjectDifficultyEnum = z.enum([
  "BEGINNER",
  "INTERMEDIATE",
  "ADVANCED",
  "EXPERT",
]);
export type ProjectDifficultyType = z.infer<typeof ProjectDifficultyEnum>;

export const VisibilityEnum = z.enum(["PUBLIC", "PRIVATE", "UNLISTED"]);
export type VisibilityType = z.infer<typeof VisibilityEnum>;

export const featureSchema = z.object({
  title: z.string().min(1, "Feature title is required"),
  description: z.string().optional().nullable(),
  isCompleted: z.boolean().default(true),
});
export type FeatureValues = z.infer<typeof featureSchema>;

export const milestoneSchema = z.object({
  title: z.string().min(1, "Milestone title is required"),
  dueDate: z.coerce.date().optional().nullable(),
  status: z.enum(["PLANNED", "IN_PROGRESS", "COMPLETED"]).default("COMPLETED"),
  description: z.string().optional().nullable(),
});
export type MilestoneValues = z.infer<typeof milestoneSchema>;

export const projectSchema = z.object({
  name: z.string().min(2, "Project name must be at least 2 characters"),
  shortName: z.string().optional().nullable(),
  slug: z.string().optional().nullable(),
  logoUrl: z.string().url("Invalid logo URL").or(z.literal("")).optional().nullable(),
  thumbnailUrl: z.string().url("Invalid thumbnail URL").or(z.literal("")).optional().nullable(),
  coverImageUrl: z.string().url("Invalid cover image URL").or(z.literal("")).optional().nullable(),
  description: z.string().min(5, "Description must be at least 5 characters"),
  longDescription: z.string().optional().nullable(),
  projectType: ProjectTypeEnum.default("SOFTWARE"),
  category: ProjectCategoryEnum.default("WEB_APPLICATION"),
  status: ProjectStatusEnum.default("COMPLETED"),
  priority: ProjectPriorityEnum.default("MEDIUM"),
  version: z.string().default("1.0.0"),
  difficulty: ProjectDifficultyEnum.default("INTERMEDIATE"),
  teamSize: z.number().int().min(1).default(1),
  startDate: z.coerce.date().optional().nullable(),
  endDate: z.coerce.date().optional().nullable(),
  isCompleted: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  isPinned: z.boolean().default(false),
  visibility: VisibilityEnum.default("PUBLIC"),
  license: z.string().default("MIT"),
  tags: z.array(z.string()).default([]),
  notes: z.string().optional().nullable(),

  // Tech Stack & Infrastructure
  programmingLanguages: z.array(z.string()).default([]),
  frameworks: z.array(z.string()).default([]),
  libraries: z.array(z.string()).default([]),
  databases: z.array(z.string()).default([]),
  cloudPlatforms: z.array(z.string()).default([]),
  hosting: z.string().optional().nullable(),
  authentication: z.string().optional().nullable(),
  storage: z.string().optional().nullable(),
  aiModels: z.array(z.string()).default([]),
  devopsTools: z.array(z.string()).default([]),
  testingTools: z.array(z.string()).default([]),

  // Repository
  repositoryProvider: z.string().default("GitHub"),
  repositoryUrl: z.string().url("Invalid repository URL").or(z.literal("")).optional().nullable(),
  repositoryBranch: z.string().default("main"),
  repositoryVisibility: z.string().default("Public"),
  commitCount: z.number().int().min(0).default(0),
  releaseTagsCount: z.number().int().min(0).default(0),
  issuesCount: z.number().int().min(0).default(0),
  pullRequestsCount: z.number().int().min(0).default(0),
  repositoryStatus: z.string().default("Active"),

  // Links & Deployments
  liveDemoUrl: z.string().url("Invalid demo URL").or(z.literal("")).optional().nullable(),
  productionUrl: z.string().url("Invalid production URL").or(z.literal("")).optional().nullable(),
  stagingUrl: z.string().url("Invalid staging URL").or(z.literal("")).optional().nullable(),
  documentationUrl: z.string().url("Invalid documentation URL").or(z.literal("")).optional().nullable(),
  apiDocsUrl: z.string().url("Invalid API docs URL").or(z.literal("")).optional().nullable(),
  swaggerUrl: z.string().url("Invalid Swagger URL").or(z.literal("")).optional().nullable(),
  postmanUrl: z.string().url("Invalid Postman URL").or(z.literal("")).optional().nullable(),
  figmaUrl: z.string().url("Invalid Figma URL").or(z.literal("")).optional().nullable(),
  notionUrl: z.string().url("Invalid Notion URL").or(z.literal("")).optional().nullable(),
  videoDemoUrl: z.string().url("Invalid video demo URL").or(z.literal("")).optional().nullable(),
  presentationUrl: z.string().url("Invalid presentation URL").or(z.literal("")).optional().nullable(),

  // Features, Milestones, Media
  features: z.array(featureSchema).default([]),
  milestones: z.array(milestoneSchema).default([]),
  architectureDiagrams: z.array(z.string()).default([]),
  screenshots: z.array(z.string()).default([]),
  mediaGallery: z.array(z.any()).default([]),
  attachments: z.array(z.any()).default([]),

  isArchived: z.boolean().default(false),
});

export type ProjectValues = z.infer<typeof projectSchema>;

export const projectQuerySchema = z.object({
  search: z.string().optional(),
  projectType: ProjectTypeEnum.optional(),
  category: ProjectCategoryEnum.optional(),
  status: ProjectStatusEnum.optional(),
  technology: z.string().optional(),
  language: z.string().optional(),
  isFeatured: z.boolean().optional(),
  isPinned: z.boolean().optional(),
  isArchived: z.boolean().optional().default(false),
  sortBy: z.enum(["newest", "oldest", "name", "complexity", "recentlyUpdated"]).optional().default("newest"),
  page: z.number().int().min(1).optional().default(1),
  limit: z.number().int().min(1).max(100).optional().default(20),
});

export type ProjectQueryValues = z.infer<typeof projectQuerySchema>;
