"use server";

import { revalidatePath } from "next/cache";
import { requireOwner } from "@/lib/auth/require-owner";
import {
  academicQuerySchema,
  academicRecordSchema,
  academicTranscriptSchema,
  academicAttachmentSchema,
  type AcademicQueryValues,
  type AcademicRecordValues,
  type AcademicTranscriptValues,
  type AcademicAttachmentValues,
} from "@/features/academic/schemas/academic-schema";
import {
  archiveAcademicRecord,
  createAcademicRecord,
  createAcademicTranscript,
  createAcademicAttachment,
  deleteAcademicTranscript,
  deleteAcademicAttachment,
  duplicateAcademicRecord,
  getAcademicAnalytics,
  getAcademicRecordById,
  getAcademicRecords,
  getAcademicStats,
  getAcademicTimeline,
  getUserTranscripts,
  getUserAttachments,
  restoreAcademicRecord,
  softDeleteAcademicRecord,
  unarchiveAcademicRecord,
  updateAcademicRecord,
} from "@/features/academic/services/academic-service";

export async function getAcademicRecordsAction(query?: Partial<AcademicQueryValues>) {
  const session = await requireOwner();
  const parsedQuery = academicQuerySchema.parse(query || {});
  return getAcademicRecords(session.user.id, parsedQuery);
}

export async function getAcademicRecordByIdAction(id: string) {
  const session = await requireOwner();
  return getAcademicRecordById(id, session.user.id);
}

export async function createAcademicRecordAction(values: AcademicRecordValues) {
  const session = await requireOwner();
  const data = academicRecordSchema.parse(values);
  const result = await createAcademicRecord(session.user.id, data);
  revalidatePath("/academic");
  revalidatePath("/dashboard");
  revalidatePath("/transcript");
  revalidatePath("/certificates");
  return { success: true, data: result };
}

export async function updateAcademicRecordAction(id: string, values: Partial<AcademicRecordValues>) {
  const session = await requireOwner();
  const result = await updateAcademicRecord(id, session.user.id, values);
  revalidatePath("/academic");
  revalidatePath("/dashboard");
  revalidatePath("/transcript");
  revalidatePath("/certificates");
  return { success: true, data: result };
}

export async function deleteAcademicRecordAction(id: string) {
  const session = await requireOwner();
  await softDeleteAcademicRecord(id, session.user.id);
  revalidatePath("/academic");
  revalidatePath("/dashboard");
  revalidatePath("/transcript");
  revalidatePath("/certificates");
  return { success: true };
}

export async function restoreAcademicRecordAction(id: string) {
  const session = await requireOwner();
  await restoreAcademicRecord(id, session.user.id);
  revalidatePath("/academic");
  revalidatePath("/dashboard");
  revalidatePath("/transcript");
  revalidatePath("/certificates");
  return { success: true };
}

export async function archiveAcademicRecordAction(id: string) {
  const session = await requireOwner();
  await archiveAcademicRecord(id, session.user.id);
  revalidatePath("/academic");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function unarchiveAcademicRecordAction(id: string) {
  const session = await requireOwner();
  await unarchiveAcademicRecord(id, session.user.id);
  revalidatePath("/academic");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function duplicateAcademicRecordAction(id: string) {
  const session = await requireOwner();
  const result = await duplicateAcademicRecord(id, session.user.id);
  revalidatePath("/academic");
  revalidatePath("/dashboard");
  return { success: true, data: result };
}

export async function getAcademicStatsAction() {
  const session = await requireOwner();
  return getAcademicStats(session.user.id);
}

export async function getAcademicTimelineAction() {
  const session = await requireOwner();
  return getAcademicTimeline(session.user.id);
}

export async function getAcademicAnalyticsAction() {
  const session = await requireOwner();
  return getAcademicAnalytics(session.user.id);
}

export async function createAcademicTranscriptAction(academicRecordId: string, values: AcademicTranscriptValues) {
  const session = await requireOwner();
  const data = academicTranscriptSchema.parse(values);
  const result = await createAcademicTranscript(session.user.id, academicRecordId, data);
  revalidatePath("/academic");
  revalidatePath("/transcript");
  return { success: true, data: result };
}

export async function getUserTranscriptsAction() {
  const session = await requireOwner();
  return getUserTranscripts(session.user.id);
}

export async function deleteAcademicTranscriptAction(id: string) {
  const session = await requireOwner();
  await deleteAcademicTranscript(id, session.user.id);
  revalidatePath("/transcript");
  revalidatePath("/academic");
  return { success: true };
}

export async function createAcademicAttachmentAction(academicRecordId: string, values: AcademicAttachmentValues) {
  const session = await requireOwner();
  const data = academicAttachmentSchema.parse(values);
  const result = await createAcademicAttachment(session.user.id, academicRecordId, data);
  revalidatePath("/academic");
  revalidatePath("/certificates");
  return { success: true, data: result };
}

export async function getUserAttachmentsAction(category?: string) {
  const session = await requireOwner();
  return getUserAttachments(session.user.id, category);
}

export async function deleteAcademicAttachmentAction(id: string) {
  const session = await requireOwner();
  await deleteAcademicAttachment(id, session.user.id);
  revalidatePath("/certificates");
  revalidatePath("/academic");
  return { success: true };
}

export async function analyzeTranscriptDataAction() {
  const session = await requireOwner();
  const { analyzeTranscriptData } = await import("../services/academic-service");
  return analyzeTranscriptData(session.user.id);
}

export async function parseTranscriptDocumentAction(rawText: string) {
  const session = await requireOwner();
  const { parseTranscriptDocument } = await import("../services/academic-service");
  return parseTranscriptDocument(session.user.id, rawText);
}
