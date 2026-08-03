"use server";

import { revalidatePath } from "next/cache";
import { requireOwner } from "@/lib/auth/require-owner";
import {
  careerQuerySchema,
  resumeSchema,
  careerExperienceSchema,
  careerReferenceSchema,
  coverLetterSchema,
  type CareerQueryValues,
  type ResumeValues,
  type CareerExperienceValues,
  type CareerReferenceValues,
  type CoverLetterValues,
} from "@/features/career/schemas/career-schema";
import {
  archiveResume,
  compileUnifiedIdentityData,
  compileUnifiedResumeMarkdown,
  createCoverLetter,
  createExperience,
  createReference,
  createResume,
  duplicateResume,
  generateAiResumeSummary,
  getCareerAnalytics,
  getCareerStats,
  getCoverLetters,
  getExperiences,
  getReferences,
  getResumeById,
  getResumes,
  restoreResume,
  setPrimaryResume,
  softDeleteCoverLetter,
  softDeleteExperience,
  softDeleteReference,
  softDeleteResume,
  unarchiveResume,
  updateCoverLetter,
  updateExperience,
  updateReference,
  updateResume,
} from "@/features/career/services/career-service";

export async function getResumesAction(query?: Partial<CareerQueryValues>) {
  const session = await requireOwner();
  const parsedQuery = careerQuerySchema.parse(query || {});
  return getResumes(session.user.id, parsedQuery);
}

export async function getResumeByIdAction(id: string) {
  const session = await requireOwner();
  return getResumeById(id, session.user.id);
}

export async function createResumeAction(values: ResumeValues) {
  const session = await requireOwner();
  const data = resumeSchema.parse(values);
  const result = await createResume(session.user.id, data);
  revalidatePath("/career");
  revalidatePath("/resume");
  revalidatePath("/dashboard");
  return { success: true, data: result };
}

export async function updateResumeAction(id: string, values: Partial<ResumeValues>) {
  const session = await requireOwner();
  const result = await updateResume(id, session.user.id, values);
  revalidatePath("/career");
  revalidatePath("/resume");
  revalidatePath("/dashboard");
  return { success: true, data: result };
}

export async function deleteResumeAction(id: string) {
  const session = await requireOwner();
  await softDeleteResume(id, session.user.id);
  revalidatePath("/career");
  revalidatePath("/resume");
  return { success: true };
}

export async function restoreResumeAction(id: string) {
  const session = await requireOwner();
  await restoreResume(id, session.user.id);
  revalidatePath("/career");
  revalidatePath("/resume");
  return { success: true };
}

export async function archiveResumeAction(id: string) {
  const session = await requireOwner();
  await archiveResume(id, session.user.id);
  revalidatePath("/career");
  revalidatePath("/resume");
  return { success: true };
}

export async function unarchiveResumeAction(id: string) {
  const session = await requireOwner();
  await unarchiveResume(id, session.user.id);
  revalidatePath("/career");
  revalidatePath("/resume");
  return { success: true };
}

export async function duplicateResumeAction(id: string) {
  const session = await requireOwner();
  const result = await duplicateResume(id, session.user.id);
  revalidatePath("/career");
  revalidatePath("/resume");
  return { success: true, data: result };
}

export async function setPrimaryResumeAction(id: string) {
  const session = await requireOwner();
  const result = await setPrimaryResume(id, session.user.id);
  revalidatePath("/career");
  revalidatePath("/resume");
  return { success: true, data: result };
}

// Experience Actions
export async function getExperiencesAction() {
  const session = await requireOwner();
  return getExperiences(session.user.id);
}

export async function createExperienceAction(values: CareerExperienceValues) {
  const session = await requireOwner();
  const data = careerExperienceSchema.parse(values);
  const result = await createExperience(session.user.id, data);
  revalidatePath("/career");
  revalidatePath("/resume");
  return { success: true, data: result };
}

export async function updateExperienceAction(id: string, values: Partial<CareerExperienceValues>) {
  const session = await requireOwner();
  await updateExperience(id, session.user.id, values);
  revalidatePath("/career");
  revalidatePath("/resume");
  return { success: true };
}

export async function deleteExperienceAction(id: string) {
  const session = await requireOwner();
  await softDeleteExperience(id, session.user.id);
  revalidatePath("/career");
  revalidatePath("/resume");
  return { success: true };
}

// References Actions
export async function getReferencesAction() {
  const session = await requireOwner();
  return getReferences(session.user.id);
}

export async function createReferenceAction(values: CareerReferenceValues) {
  const session = await requireOwner();
  const data = careerReferenceSchema.parse(values);
  const result = await createReference(session.user.id, data);
  revalidatePath("/career");
  return { success: true, data: result };
}

export async function deleteReferenceAction(id: string) {
  const session = await requireOwner();
  await softDeleteReference(id, session.user.id);
  revalidatePath("/career");
  return { success: true };
}

// Cover Letter Actions
export async function getCoverLettersAction() {
  const session = await requireOwner();
  return getCoverLetters(session.user.id);
}

export async function createCoverLetterAction(values: CoverLetterValues) {
  const session = await requireOwner();
  const data = coverLetterSchema.parse(values);
  const result = await createCoverLetter(session.user.id, data);
  revalidatePath("/career");
  return { success: true, data: result };
}

export async function deleteCoverLetterAction(id: string) {
  const session = await requireOwner();
  await softDeleteCoverLetter(id, session.user.id);
  revalidatePath("/career");
  return { success: true };
}

// Unified Exporter & AI Actions
export async function compileUnifiedIdentityDataAction() {
  const session = await requireOwner();
  return compileUnifiedIdentityData(session.user.id);
}

export async function compileUnifiedResumeMarkdownAction(resumeValues?: Partial<ResumeValues>) {
  const session = await requireOwner();
  return compileUnifiedResumeMarkdown(session.user.id, resumeValues);
}

export async function getCareerStatsAction() {
  const session = await requireOwner();
  return getCareerStats(session.user.id);
}

export async function getCareerAnalyticsAction() {
  const session = await requireOwner();
  return getCareerAnalytics(session.user.id);
}

export async function generateAiResumeSummaryAction(targetRole?: string) {
  const session = await requireOwner();
  return generateAiResumeSummary(session.user.id, targetRole);
}

export async function analyzeCareerIntelligenceAction() {
  const session = await requireOwner();
  const { analyzeCareerIntelligence } = await import("../services/career-service");
  return analyzeCareerIntelligence(session.user.id);
}

export async function analyzeJobDescriptionMatchAction(jobDescription: string) {
  const session = await requireOwner();
  const { analyzeJobDescriptionMatch } = await import("../services/career-service");
  return analyzeJobDescriptionMatch(session.user.id, jobDescription);
}

export async function generateInterviewPrepAction(targetRole?: string) {
  const session = await requireOwner();
  const { generateInterviewPrep } = await import("../services/career-service");
  return generateInterviewPrep(session.user.id, targetRole);
}

export async function buildCareerTimelineAction() {
  const session = await requireOwner();
  const { buildCareerTimeline } = await import("../services/career-service");
  return buildCareerTimeline(session.user.id);
}

