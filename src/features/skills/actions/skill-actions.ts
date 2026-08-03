"use server";

import { revalidatePath } from "next/cache";
import { requireOwner } from "@/lib/auth/require-owner";
import {
  skillQuerySchema,
  skillSchema,
  skillEvidenceSchema,
  type SkillQueryValues,
  type SkillValues,
  type SkillEvidenceValues,
} from "@/features/skills/schemas/skill-schema";
import {
  addEvidenceToSkill,
  archiveSkill,
  autoScanAndDetectSkills,
  createSkill,
  duplicateSkill,
  getLearningTimeline,
  getSkillAnalytics,
  getSkillById,
  getSkillGraph,
  getSkills,
  getSkillStats,
  restoreSkill,
  softDeleteSkill,
  toggleFeaturedSkill,
  togglePinnedSkill,
  unarchiveSkill,
  updateSkill,
} from "@/features/skills/services/skill-service";

export async function getSkillsAction(query?: Partial<SkillQueryValues>) {
  const session = await requireOwner();
  const parsedQuery = skillQuerySchema.parse(query || {});
  return getSkills(session.user.id, parsedQuery);
}

export async function getSkillByIdAction(id: string) {
  const session = await requireOwner();
  return getSkillById(id, session.user.id);
}

export async function createSkillAction(values: SkillValues) {
  const session = await requireOwner();
  const data = skillSchema.parse(values);
  const result = await createSkill(session.user.id, data);
  revalidatePath("/skills");
  revalidatePath("/profile");
  revalidatePath("/dashboard");
  return { success: true, data: result };
}

export async function updateSkillAction(id: string, values: Partial<SkillValues>) {
  const session = await requireOwner();
  const result = await updateSkill(id, session.user.id, values);
  revalidatePath("/skills");
  revalidatePath("/profile");
  revalidatePath("/dashboard");
  return { success: true, data: result };
}

export async function addEvidenceToSkillAction(skillId: string, values: SkillEvidenceValues) {
  const session = await requireOwner();
  const evidence = skillEvidenceSchema.parse(values);
  const result = await addEvidenceToSkill(skillId, session.user.id, evidence);
  revalidatePath("/skills");
  revalidatePath("/profile");
  return { success: true, data: result };
}

export async function deleteSkillAction(id: string) {
  const session = await requireOwner();
  await softDeleteSkill(id, session.user.id);
  revalidatePath("/skills");
  revalidatePath("/profile");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function restoreSkillAction(id: string) {
  const session = await requireOwner();
  await restoreSkill(id, session.user.id);
  revalidatePath("/skills");
  revalidatePath("/profile");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function archiveSkillAction(id: string) {
  const session = await requireOwner();
  await archiveSkill(id, session.user.id);
  revalidatePath("/skills");
  revalidatePath("/profile");
  return { success: true };
}

export async function unarchiveSkillAction(id: string) {
  const session = await requireOwner();
  await unarchiveSkill(id, session.user.id);
  revalidatePath("/skills");
  revalidatePath("/profile");
  return { success: true };
}

export async function duplicateSkillAction(id: string) {
  const session = await requireOwner();
  const result = await duplicateSkill(id, session.user.id);
  revalidatePath("/skills");
  revalidatePath("/profile");
  return { success: true, data: result };
}

export async function togglePinnedSkillAction(id: string) {
  const session = await requireOwner();
  const result = await togglePinnedSkill(id, session.user.id);
  revalidatePath("/skills");
  return { success: true, data: result };
}

export async function toggleFeaturedSkillAction(id: string) {
  const session = await requireOwner();
  const result = await toggleFeaturedSkill(id, session.user.id);
  revalidatePath("/skills");
  return { success: true, data: result };
}

export async function getSkillStatsAction() {
  const session = await requireOwner();
  return getSkillStats(session.user.id);
}

export async function getSkillAnalyticsAction() {
  const session = await requireOwner();
  return getSkillAnalytics(session.user.id);
}

export async function getLearningTimelineAction() {
  const session = await requireOwner();
  return getLearningTimeline(session.user.id);
}

export async function getSkillGraphAction() {
  const session = await requireOwner();
  return getSkillGraph(session.user.id);
}

export async function autoScanAndDetectSkillsAction() {
  const session = await requireOwner();
  const result = await autoScanAndDetectSkills(session.user.id);
  revalidatePath("/skills");
  revalidatePath("/profile");
  return { success: true, data: result };
}

export async function analyzeSkillIntelligenceAction() {
  const session = await requireOwner();
  const { analyzeSkillIntelligence } = await import("../services/skill-service");
  return analyzeSkillIntelligence(session.user.id);
}

export async function generateSkillGapAnalysisAction() {
  const session = await requireOwner();
  const { generateSkillGapAnalysis } = await import("../services/skill-service");
  return generateSkillGapAnalysis(session.user.id);
}

export async function generateCareerReadinessReportAction() {
  const session = await requireOwner();
  const { generateCareerReadinessReport } = await import("../services/skill-service");
  return generateCareerReadinessReport(session.user.id);
}

export async function generateSkillRecommendationsAction() {
  const session = await requireOwner();
  const { generateSkillRecommendations } = await import("../services/skill-service");
  return generateSkillRecommendations(session.user.id);
}

export async function generateSkillLearningPlanAction() {
  const session = await requireOwner();
  const { generateSkillLearningPlan } = await import("../services/skill-service");
  return generateSkillLearningPlan(session.user.id);
}

