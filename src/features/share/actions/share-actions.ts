"use server";

import { revalidatePath } from "next/cache";
import { requireOwner } from "@/lib/auth/require-owner";
import {
  shareQuerySchema,
  shareLinkSchema,
  sharePackageSchema,
  unlockShareSchema,
  type ShareQueryValues,
  type ShareLinkValues,
  type SharePackageValues,
} from "@/features/share/schemas/share-schema";
import {
  archiveShareLink,
  createShareLink,
  createSharePackage,
  getAccessLogs,
  getShareAnalytics,
  getShareLinkById,
  getShareLinks,
  getSharePackages,
  getShareStats,
  resolvePublicShareByToken,
  revokeShareLink,
  runAiPrivacyCheck,
  softDeleteShareLink,
  softDeleteSharePackage,
  unarchiveShareLink,
  unlockPublicShareWithPassword,
  updateShareLink,
  updateSharePackage,
} from "@/features/share/services/share-service";

export async function getShareLinksAction(query?: Partial<ShareQueryValues>) {
  const session = await requireOwner();
  const parsedQuery = shareQuerySchema.parse(query || {});
  return getShareLinks(session.user.id, parsedQuery);
}

export async function getShareLinkByIdAction(id: string) {
  const session = await requireOwner();
  return getShareLinkById(id, session.user.id);
}

export async function createShareLinkAction(values: ShareLinkValues) {
  const session = await requireOwner();
  const data = shareLinkSchema.parse(values);
  const result = await createShareLink(session.user.id, data);
  revalidatePath("/share");
  revalidatePath("/dashboard");
  return { success: true, data: result };
}

export async function updateShareLinkAction(id: string, values: Partial<ShareLinkValues>) {
  const session = await requireOwner();
  const result = await updateShareLink(id, session.user.id, values);
  revalidatePath("/share");
  return { success: true, data: result };
}

export async function revokeShareLinkAction(id: string) {
  const session = await requireOwner();
  await revokeShareLink(id, session.user.id);
  revalidatePath("/share");
  return { success: true };
}

export async function deleteShareLinkAction(id: string) {
  const session = await requireOwner();
  await softDeleteShareLink(id, session.user.id);
  revalidatePath("/share");
  return { success: true };
}

export async function archiveShareLinkAction(id: string) {
  const session = await requireOwner();
  await archiveShareLink(id, session.user.id);
  revalidatePath("/share");
  return { success: true };
}

export async function unarchiveShareLinkAction(id: string) {
  const session = await requireOwner();
  await unarchiveShareLink(id, session.user.id);
  revalidatePath("/share");
  return { success: true };
}

// Packages Actions
export async function getSharePackagesAction() {
  const session = await requireOwner();
  return getSharePackages(session.user.id);
}

export async function createSharePackageAction(values: SharePackageValues) {
  const session = await requireOwner();
  const data = sharePackageSchema.parse(values);
  const result = await createSharePackage(session.user.id, data);
  revalidatePath("/share");
  return { success: true, data: result };
}

export async function deleteSharePackageAction(id: string) {
  const session = await requireOwner();
  await softDeleteSharePackage(id, session.user.id);
  revalidatePath("/share");
  return { success: true };
}

// Access Logs & Analytics
export async function getAccessLogsAction() {
  const session = await requireOwner();
  return getAccessLogs(session.user.id);
}

export async function getShareStatsAction() {
  const session = await requireOwner();
  return getShareStats(session.user.id);
}

export async function getShareAnalyticsAction() {
  const session = await requireOwner();
  return getShareAnalytics(session.user.id);
}

export async function runAiPrivacyCheckAction() {
  const session = await requireOwner();
  return runAiPrivacyCheck(session.user.id);
}

// Public Unauthenticated Share Actions
export async function resolvePublicShareByTokenAction(token: string) {
  return resolvePublicShareByToken(token);
}

export async function unlockPublicShareWithPasswordAction(token: string, passwordAttempt: string) {
  const parsed = unlockShareSchema.parse({ token, password: passwordAttempt });
  return unlockPublicShareWithPassword(parsed.token, parsed.password || "");
}

export async function verifyIntegrityBadgeAction(tokenOrVerificationId: string) {
  const { verifyIntegrityBadge } = await import("@/features/share/services/verification-service");
  return verifyIntegrityBadge(tokenOrVerificationId);
}

export async function computeCredentialTrustIndexAction(token: string) {
  const { computeCredentialTrustIndex } = await import("../services/share-service");
  return computeCredentialTrustIndex(token);
}

export async function generateVerificationReportAction(token: string) {
  const { generateVerificationReport } = await import("../services/share-service");
  return generateVerificationReport(token);
}

export async function generateAiVerificationAssistantAction(token: string, targetType?: string) {
  const { generateAiVerificationAssistant } = await import("../services/share-service");
  return generateAiVerificationAssistant(token, targetType);
}

