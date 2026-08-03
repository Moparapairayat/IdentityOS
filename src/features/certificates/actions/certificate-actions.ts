"use server";

import { revalidatePath } from "next/cache";
import { requireOwner } from "@/lib/auth/require-owner";
import {
  certificateQuerySchema,
  certificateRecordSchema,
  type CertificateQueryValues,
  type CertificateRecordValues,
} from "@/features/certificates/schemas/certificate-schema";
import {
  archiveCertificate,
  createCertificate,
  duplicateCertificate,
  getCertificateAnalytics,
  getCertificateById,
  getCertificates,
  getCertificateStats,
  getCertificateTimeline,
  restoreCertificate,
  softDeleteCertificate,
  unarchiveCertificate,
  updateCertificate,
} from "@/features/certificates/services/certificate-service";

export async function getCertificatesAction(query?: Partial<CertificateQueryValues>) {
  const session = await requireOwner();
  const parsedQuery = certificateQuerySchema.parse(query || {});
  return getCertificates(session.user.id, parsedQuery);
}

export async function getCertificateByIdAction(id: string) {
  const session = await requireOwner();
  return getCertificateById(id, session.user.id);
}

export async function createCertificateAction(values: CertificateRecordValues) {
  const session = await requireOwner();
  const data = certificateRecordSchema.parse(values);
  const result = await createCertificate(session.user.id, data);
  revalidatePath("/certificates");
  revalidatePath("/dashboard");
  return { success: true, data: result };
}

export async function updateCertificateAction(id: string, values: Partial<CertificateRecordValues>) {
  const session = await requireOwner();
  const result = await updateCertificate(id, session.user.id, values);
  revalidatePath("/certificates");
  revalidatePath("/dashboard");
  return { success: true, data: result };
}

export async function deleteCertificateAction(id: string) {
  const session = await requireOwner();
  await softDeleteCertificate(id, session.user.id);
  revalidatePath("/certificates");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function restoreCertificateAction(id: string) {
  const session = await requireOwner();
  await restoreCertificate(id, session.user.id);
  revalidatePath("/certificates");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function archiveCertificateAction(id: string) {
  const session = await requireOwner();
  await archiveCertificate(id, session.user.id);
  revalidatePath("/certificates");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function unarchiveCertificateAction(id: string) {
  const session = await requireOwner();
  await unarchiveCertificate(id, session.user.id);
  revalidatePath("/certificates");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function duplicateCertificateAction(id: string) {
  const session = await requireOwner();
  const result = await duplicateCertificate(id, session.user.id);
  revalidatePath("/certificates");
  revalidatePath("/dashboard");
  return { success: true, data: result };
}

export async function getCertificateStatsAction() {
  const session = await requireOwner();
  return getCertificateStats(session.user.id);
}

export async function getCertificateAnalyticsAction() {
  const session = await requireOwner();
  return getCertificateAnalytics(session.user.id);
}

export async function getCertificateTimelineAction() {
  const session = await requireOwner();
  return getCertificateTimeline(session.user.id);
}

export async function analyzeCertificateTrustScoreAction() {
  const session = await requireOwner();
  const { analyzeCertificateTrustScore } = await import("../services/certificate-service");
  return analyzeCertificateTrustScore(session.user.id);
}

export async function parseCertificateDocumentAction(rawText: string) {
  const session = await requireOwner();
  const { parseCertificateDocument } = await import("../services/certificate-service");
  return parseCertificateDocument(session.user.id, rawText);
}

