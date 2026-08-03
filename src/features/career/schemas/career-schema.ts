import { z } from "zod";

export const ResumeTypeEnum = z.enum([
  "ATS_RESUME",
  "ACADEMIC_RESUME",
  "RESEARCH_RESUME",
  "INDUSTRY_RESUME",
  "SCHOLARSHIP_RESUME",
  "INTERNSHIP_RESUME",
  "CUSTOM_RESUME",
]);
export type ResumeTypeType = z.infer<typeof ResumeTypeEnum>;

export const ResumeTemplateEnum = z.enum([
  "MODERN",
  "MINIMAL",
  "PROFESSIONAL",
  "ACADEMIC",
  "RESEARCH",
  "CORPORATE",
  "CREATIVE",
]);
export type ResumeTemplateType = z.infer<typeof ResumeTemplateEnum>;

export const ExperienceTypeEnum = z.enum([
  "EMPLOYMENT",
  "INTERNSHIP",
  "FREELANCE",
  "RESEARCH_ASSISTANT",
  "TEACHING_ASSISTANT",
  "VOLUNTEER",
  "LEADERSHIP",
  "CUSTOM",
]);
export type ExperienceTypeType = z.infer<typeof ExperienceTypeEnum>;

export const ReferenceTypeEnum = z.enum([
  "ACADEMIC",
  "PROFESSIONAL",
  "RESEARCH",
  "CUSTOM",
]);
export type ReferenceTypeType = z.infer<typeof ReferenceTypeEnum>;

export const CoverLetterTypeEnum = z.enum([
  "JOB_SPECIFIC",
  "SCHOLARSHIP",
  "UNIVERSITY_APPLICATION",
  "RESEARCH_POSITION",
  "INTERNSHIP",
  "CUSTOM",
]);
export type CoverLetterTypeType = z.infer<typeof CoverLetterTypeEnum>;

export const VisibilityEnum = z.enum(["PUBLIC", "PRIVATE", "UNLISTED"]);

export const careerExperienceSchema = z.object({
  company: z.string().min(1, "Company or Organization name is required"),
  role: z.string().min(1, "Job title / Role is required"),
  experienceType: ExperienceTypeEnum.default("EMPLOYMENT"),
  location: z.string().optional().nullable(),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().optional().nullable(),
  isCurrent: z.boolean().default(false),
  description: z.string().min(5, "Description is required"),
  highlights: z.array(z.string()).default([]),
  skillsUsed: z.array(z.string()).default([]),
  projectsLinked: z.array(z.string()).default([]),
  verificationBadge: z.string().optional().nullable(),
  notes: z.string().optional().nullable(),
  isArchived: z.boolean().default(false),
});

export type CareerExperienceValues = z.infer<typeof careerExperienceSchema>;

export const careerReferenceSchema = z.object({
  name: z.string().min(1, "Reference name is required"),
  title: z.string().min(1, "Title / Position is required"),
  organization: z.string().min(1, "Organization is required"),
  email: z.string().email("Invalid email").or(z.literal("")).optional().nullable(),
  phone: z.string().optional().nullable(),
  relationship: z.string().min(1, "Relationship description is required"),
  referenceType: ReferenceTypeEnum.default("PROFESSIONAL"),
  notes: z.string().optional().nullable(),
  isArchived: z.boolean().default(false),
});

export type CareerReferenceValues = z.infer<typeof careerReferenceSchema>;

export const resumeSchema = z.object({
  title: z.string().min(2, "Resume title is required"),
  targetRole: z.string().optional().nullable(),
  targetCompany: z.string().optional().nullable(),
  resumeType: ResumeTypeEnum.default("ATS_RESUME"),
  template: ResumeTemplateEnum.default("MODERN"),
  summary: z.string().optional().nullable(),
  skills: z.array(z.string()).default([]),
  atsScore: z.number().int().min(0).max(100).default(88),
  contentJson: z.any().default({}),
  markdownContent: z.string().optional().nullable(),
  version: z.string().default("1.0"),
  isPrimary: z.boolean().default(false),
  isFeatured: z.boolean().default(false),
  visibility: VisibilityEnum.default("PUBLIC"),
  isArchived: z.boolean().default(false),
});

export type ResumeValues = z.infer<typeof resumeSchema>;

export const coverLetterSchema = z.object({
  title: z.string().min(2, "Cover letter title is required"),
  recipientName: z.string().optional().nullable(),
  recipientRole: z.string().optional().nullable(),
  companyName: z.string().optional().nullable(),
  jobTitle: z.string().optional().nullable(),
  coverLetterType: CoverLetterTypeEnum.default("JOB_SPECIFIC"),
  body: z.string().min(10, "Body content is required"),
  markdownContent: z.string().optional().nullable(),
  isArchived: z.boolean().default(false),
});

export type CoverLetterValues = z.infer<typeof coverLetterSchema>;

export const careerQuerySchema = z.object({
  search: z.string().optional(),
  resumeType: ResumeTypeEnum.optional(),
  template: ResumeTemplateEnum.optional(),
  experienceType: ExperienceTypeEnum.optional(),
  referenceType: ReferenceTypeEnum.optional(),
  isArchived: z.boolean().optional().default(false),
  sortBy: z.enum(["newest", "atsScore", "title", "oldest"]).optional().default("newest"),
  page: z.number().int().min(1).optional().default(1),
  limit: z.number().int().min(1).max(100).optional().default(30),
});

export type CareerQueryValues = z.infer<typeof careerQuerySchema>;
