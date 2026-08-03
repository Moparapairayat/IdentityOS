"use server";

import { revalidatePath } from "next/cache";
import { requireOwner } from "@/lib/auth/require-owner";
import {
  researchQuerySchema,
  researchPaperSchema,
  type ResearchQueryValues,
  type ResearchPaperValues,
} from "@/features/research/schemas/research-schema";
import {
  archiveResearchPaper,
  createResearchPaper,
  detectDuplicatePapers,
  detectRelatedPapers,
  duplicateResearchPaper,
  generateAiResearchSummary,
  getResearchAnalytics,
  getResearchPaperById,
  getResearchPapers,
  getResearchStats,
  getResearchTimeline,
  restoreResearchPaper,
  softDeleteResearchPaper,
  unarchiveResearchPaper,
  updateResearchPaper,
} from "@/features/research/services/research-service";

export async function getResearchPapersAction(query?: Partial<ResearchQueryValues>) {
  const session = await requireOwner();
  const parsedQuery = researchQuerySchema.parse(query || {});
  return getResearchPapers(session.user.id, parsedQuery);
}

export async function getResearchPaperByIdAction(id: string) {
  const session = await requireOwner();
  return getResearchPaperById(id, session.user.id);
}

export async function createResearchPaperAction(values: ResearchPaperValues) {
  const session = await requireOwner();
  const data = researchPaperSchema.parse(values);
  const result = await createResearchPaper(session.user.id, data);
  revalidatePath("/research");
  revalidatePath("/dashboard");
  return { success: true, data: result };
}

export async function updateResearchPaperAction(id: string, values: Partial<ResearchPaperValues>) {
  const session = await requireOwner();
  const result = await updateResearchPaper(id, session.user.id, values);
  revalidatePath("/research");
  revalidatePath("/dashboard");
  return { success: true, data: result };
}

export async function deleteResearchPaperAction(id: string) {
  const session = await requireOwner();
  await softDeleteResearchPaper(id, session.user.id);
  revalidatePath("/research");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function restoreResearchPaperAction(id: string) {
  const session = await requireOwner();
  await restoreResearchPaper(id, session.user.id);
  revalidatePath("/research");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function archiveResearchPaperAction(id: string) {
  const session = await requireOwner();
  await archiveResearchPaper(id, session.user.id);
  revalidatePath("/research");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function unarchiveResearchPaperAction(id: string) {
  const session = await requireOwner();
  await unarchiveResearchPaper(id, session.user.id);
  revalidatePath("/research");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function duplicateResearchPaperAction(id: string) {
  const session = await requireOwner();
  const result = await duplicateResearchPaper(id, session.user.id);
  revalidatePath("/research");
  revalidatePath("/dashboard");
  return { success: true, data: result };
}

export async function getResearchStatsAction() {
  const session = await requireOwner();
  return getResearchStats(session.user.id);
}

export async function getResearchAnalyticsAction() {
  const session = await requireOwner();
  return getResearchAnalytics(session.user.id);
}

export async function getResearchTimelineAction() {
  const session = await requireOwner();
  return getResearchTimeline(session.user.id);
}

export async function generateAiResearchSummaryAction(paperId: string) {
  const session = await requireOwner();
  return generateAiResearchSummary(paperId, session.user.id);
}

export async function analyzeResearchImpactAction() {
  const session = await requireOwner();
  const { analyzeResearchImpact } = await import("../services/research-service");
  return analyzeResearchImpact(session.user.id);
}

export async function generateAiLiteratureReviewAction() {
  const session = await requireOwner();
  const { generateAiLiteratureReview } = await import("../services/research-service");
  return generateAiLiteratureReview(session.user.id);
}

export async function parseResearchMetadataByDoiAction(doi: string) {
  const session = await requireOwner();
  const { parseResearchMetadataByDoi } = await import("../services/research-service");
  return parseResearchMetadataByDoi(session.user.id, doi);
}


export async function detectDuplicatePapersAction(title: string, doi?: string | null) {
  const session = await requireOwner();
  return detectDuplicatePapers(session.user.id, title, doi);
}

export async function detectRelatedPapersAction(paperId: string) {
  const session = await requireOwner();
  return detectRelatedPapers(session.user.id, paperId);
}
