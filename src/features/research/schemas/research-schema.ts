import { z } from "zod";

export const ResearchCategoryEnum = z.enum([
  "ARTIFICIAL_INTELLIGENCE",
  "MACHINE_LEARNING",
  "COMPUTER_SCIENCE",
  "CYBER_SECURITY",
  "DATA_SCIENCE",
  "SOFTWARE_ENGINEERING",
  "ELECTRICAL_ENGINEERING",
  "CIVIL_ENGINEERING",
  "MECHANICAL_ENGINEERING",
  "MATHEMATICS",
  "PHYSICS",
  "CUSTOM",
]);
export type ResearchCategoryType = z.infer<typeof ResearchCategoryEnum>;

export const PublicationTypeEnum = z.enum([
  "JOURNAL_PUBLICATION",
  "CONFERENCE_PUBLICATION",
  "BOOK_CHAPTER",
  "BOOK",
  "TECHNICAL_REPORT",
  "WHITE_PAPER",
  "PREPRINT",
  "DATASET",
  "POSTER",
  "PRESENTATION_SLIDES",
  "RESEARCH_NOTE",
  "CUSTOM",
]);
export type PublicationTypeType = z.infer<typeof PublicationTypeEnum>;

export const PublicationStatusEnum = z.enum([
  "DRAFT",
  "SUBMITTED",
  "UNDER_REVIEW",
  "ACCEPTED",
  "PUBLISHED",
  "REJECTED",
  "WITHDRAWN",
  "ARCHIVED",
]);
export type PublicationStatusType = z.infer<typeof PublicationStatusEnum>;

export const VerificationStatusEnum = z.enum([
  "UNVERIFIED",
  "PENDING",
  "VERIFIED",
  "REJECTED",
]);
export type VerificationStatusType = z.infer<typeof VerificationStatusEnum>;

export const VisibilityEnum = z.enum(["PUBLIC", "PRIVATE", "UNLISTED"]);
export type VisibilityType = z.infer<typeof VisibilityEnum>;

export const authorSchema = z.object({
  name: z.string().min(1, "Author name is required"),
  affiliation: z.string().optional().nullable(),
  orcid: z.string().optional().nullable(),
  email: z.string().email("Invalid author email").or(z.literal("")).optional().nullable(),
  contribution: z.string().optional().nullable(),
  isCorresponding: z.boolean().default(false),
  authorOrder: z.number().default(1),
});
export type AuthorValues = z.infer<typeof authorSchema>;

export const supplementaryFileSchema = z.object({
  title: z.string().min(1, "File title is required"),
  url: z.string().url("Invalid file URL"),
  fileType: z.string().optional().nullable(),
  fileSize: z.number().optional().nullable(),
});
export type SupplementaryFileValues = z.infer<typeof supplementaryFileSchema>;

export const externalLinkSchema = z.object({
  label: z.string().min(1, "Link label is required"),
  url: z.string().url("Invalid link URL"),
  platform: z.enum([
    "GITHUB",
    "GITLAB",
    "PROJECT_WEBSITE",
    "DOI",
    "PUBLISHER",
    "DATASET",
    "DEMO",
    "GOOGLE_SCHOLAR",
    "ORCID",
    "RESEARCHGATE",
    "SEMANTIC_SCHOLAR",
    "CROSSREF",
    "ZENODO",
    "FIGSHARE",
    "OTHER",
  ]).default("OTHER"),
});
export type ExternalLinkValues = z.infer<typeof externalLinkSchema>;

export const researchPaperSchema = z.object({
  title: z.string().min(2, "Research title must be at least 2 characters"),
  subtitle: z.string().optional().nullable(),
  abstract: z.string().optional().nullable(),
  keywords: z.array(z.string()).optional().default([]),
  category: ResearchCategoryEnum.default("ARTIFICIAL_INTELLIGENCE"),
  researchArea: z.string().optional().nullable(),
  publicationType: PublicationTypeEnum.default("JOURNAL_PUBLICATION"),
  publicationStatus: PublicationStatusEnum.default("PUBLISHED"),
  publicationDate: z.coerce.date().optional().nullable(),
  journal: z.string().optional().nullable(),
  conference: z.string().optional().nullable(),
  publisher: z.string().optional().nullable(),
  volume: z.string().optional().nullable(),
  issue: z.string().optional().nullable(),
  pages: z.string().optional().nullable(),
  doi: z.string().optional().nullable(),
  isbn: z.string().optional().nullable(),
  issn: z.string().optional().nullable(),
  url: z.string().url("Invalid paper URL").or(z.literal("")).optional().nullable(),
  pdfUrl: z.string().url("Invalid PDF URL").or(z.literal("")).optional().nullable(),
  datasetUrl: z.string().url("Invalid dataset URL").or(z.literal("")).optional().nullable(),
  sourceCodeUrl: z.string().url("Invalid source code URL").or(z.literal("")).optional().nullable(),
  presentationUrl: z.string().url("Invalid presentation URL").or(z.literal("")).optional().nullable(),
  posterUrl: z.string().url("Invalid poster URL").or(z.literal("")).optional().nullable(),
  language: z.string().default("English"),
  license: z.string().default("CC BY 4.0"),
  funding: z.string().optional().nullable(),
  grant: z.string().optional().nullable(),
  notes: z.string().optional().nullable(),
  citationCount: z.number().int().min(0).default(0),
  authors: z.array(authorSchema).default([]),
  supplementaryFiles: z.array(supplementaryFileSchema).default([]),
  externalLinks: z.array(externalLinkSchema).default([]),
  verificationStatus: VerificationStatusEnum.default("UNVERIFIED"),
  visibility: VisibilityEnum.default("PUBLIC"),
  isArchived: z.boolean().default(false),
});

export type ResearchPaperValues = z.infer<typeof researchPaperSchema>;

export const researchQuerySchema = z.object({
  search: z.string().optional(),
  category: ResearchCategoryEnum.optional(),
  publicationType: PublicationTypeEnum.optional(),
  publicationStatus: PublicationStatusEnum.optional(),
  publisher: z.string().optional(),
  year: z.number().int().optional(),
  isArchived: z.boolean().optional().default(false),
  sortBy: z.enum(["newest", "oldest", "title", "citationCount", "publicationDate"]).optional().default("newest"),
  page: z.number().int().min(1).optional().default(1),
  limit: z.number().int().min(1).max(100).optional().default(20),
});

export type ResearchQueryValues = z.infer<typeof researchQuerySchema>;
