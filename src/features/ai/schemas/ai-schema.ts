import { z } from "zod";

export const NodeTypeEnum = z.enum([
  "PROFILE",
  "ACADEMIC",
  "CERTIFICATE",
  "RESEARCH",
  "PROJECT",
  "SKILL",
  "RESUME",
  "PROFESSIONAL_PROFILE",
  "SHARE_LINK",
  "VAULT_DOCUMENT",
]);
export type NodeTypeType = z.infer<typeof NodeTypeEnum>;

export const RelationshipTypeEnum = z.enum([
  "CERTIFICATE_TO_SKILL",
  "SKILL_TO_PROJECT",
  "PROJECT_TO_RESEARCH",
  "RESEARCH_TO_PUBLICATION",
  "PUBLICATION_TO_ACADEMIC",
  "PROJECT_TO_GITHUB",
  "GITHUB_TO_SKILL",
  "RESUME_TO_CERTIFICATE",
  "RESUME_TO_PROJECT",
  "RESEARCH_TO_DATASET",
  "PROJECT_TO_PORTFOLIO",
  "CUSTOM_RELATION",
]);
export type RelationshipTypeType = z.infer<typeof RelationshipTypeEnum>;

export const RecommendationTypeEnum = z.enum([
  "SKILL_GAP",
  "PROJECT_SUGGESTION",
  "CERTIFICATE_RENEWAL",
  "RESUME_IMPROVEMENT",
  "CAREER_GROWTH",
]);
export type RecommendationTypeType = z.infer<typeof RecommendationTypeEnum>;

export const InsightCategoryEnum = z.enum([
  "ACADEMIC",
  "RESEARCH",
  "CAREER",
  "SKILL",
  "PROJECT",
  "GROWTH",
]);
export type InsightCategoryType = z.infer<typeof InsightCategoryEnum>;

export const aiQuerySchema = z.object({
  query: z.string().min(1, "Natural language query is required"),
  contextFilter: NodeTypeEnum.optional(),
});

export type AiQueryValues = z.infer<typeof aiQuerySchema>;

export const semanticSearchSchema = z.object({
  searchTerm: z.string().min(1, "Search term is required"),
  nodeType: NodeTypeEnum.optional(),
  limit: z.number().int().min(1).max(50).default(20),
});

export type SemanticSearchValues = z.infer<typeof semanticSearchSchema>;
