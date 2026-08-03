"use server";

import { revalidatePath } from "next/cache";
import { requireOwner } from "@/lib/auth/require-owner";
import {
  professionalQuerySchema,
  professionalProfileSchema,
  type ProfessionalQueryValues,
  type ProfessionalProfileValues,
} from "@/features/professional/schemas/professional-schema";
import {
  archiveProfile,
  createProfile,
  duplicateProfile,
  generateAiProfileSummary,
  getProfileAnalytics,
  getProfileById,
  getProfiles,
  getProfileStats,
  reorderProfiles,
  restoreProfile,
  softDeleteProfile,
  toggleFavoriteProfile,
  toggleFeaturedProfile,
  togglePinnedProfile,
  unarchiveProfile,
  updateProfile,
  updateVerificationStatus,
} from "@/features/professional/services/professional-service";

export async function getProfilesAction(query?: Partial<ProfessionalQueryValues>) {
  const session = await requireOwner();
  const parsedQuery = professionalQuerySchema.parse(query || {});
  return getProfiles(session.user.id, parsedQuery);
}

export async function getProfileByIdAction(id: string) {
  const session = await requireOwner();
  return getProfileById(id, session.user.id);
}

export async function createProfileAction(values: ProfessionalProfileValues) {
  const session = await requireOwner();
  const data = professionalProfileSchema.parse(values);
  const result = await createProfile(session.user.id, data);
  revalidatePath("/professional");
  revalidatePath("/profile");
  revalidatePath("/dashboard");
  return { success: true, data: result };
}

export async function updateProfileAction(id: string, values: Partial<ProfessionalProfileValues>) {
  const session = await requireOwner();
  const result = await updateProfile(id, session.user.id, values);
  revalidatePath("/professional");
  revalidatePath("/profile");
  revalidatePath("/dashboard");
  return { success: true, data: result };
}

export async function deleteProfileAction(id: string) {
  const session = await requireOwner();
  await softDeleteProfile(id, session.user.id);
  revalidatePath("/professional");
  revalidatePath("/profile");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function restoreProfileAction(id: string) {
  const session = await requireOwner();
  await restoreProfile(id, session.user.id);
  revalidatePath("/professional");
  revalidatePath("/profile");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function archiveProfileAction(id: string) {
  const session = await requireOwner();
  await archiveProfile(id, session.user.id);
  revalidatePath("/professional");
  revalidatePath("/profile");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function unarchiveProfileAction(id: string) {
  const session = await requireOwner();
  await unarchiveProfile(id, session.user.id);
  revalidatePath("/professional");
  revalidatePath("/profile");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function duplicateProfileAction(id: string) {
  const session = await requireOwner();
  const result = await duplicateProfile(id, session.user.id);
  revalidatePath("/professional");
  revalidatePath("/profile");
  revalidatePath("/dashboard");
  return { success: true, data: result };
}

export async function reorderProfilesAction(items: { id: string; sortOrder: number }[]) {
  const session = await requireOwner();
  const result = await reorderProfiles(session.user.id, items);
  revalidatePath("/professional");
  revalidatePath("/profile");
  return result;
}

export async function togglePinnedProfileAction(id: string) {
  const session = await requireOwner();
  const result = await togglePinnedProfile(id, session.user.id);
  revalidatePath("/professional");
  revalidatePath("/profile");
  return { success: true, data: result };
}

export async function toggleFavoriteProfileAction(id: string) {
  const session = await requireOwner();
  const result = await toggleFavoriteProfile(id, session.user.id);
  revalidatePath("/professional");
  revalidatePath("/profile");
  return { success: true, data: result };
}

export async function toggleFeaturedProfileAction(id: string) {
  const session = await requireOwner();
  const result = await toggleFeaturedProfile(id, session.user.id);
  revalidatePath("/professional");
  revalidatePath("/profile");
  return { success: true, data: result };
}

export async function updateVerificationStatusAction(
  id: string,
  status: "UNVERIFIED" | "PENDING" | "VERIFIED" | "REJECTED",
  badge?: string
) {
  const session = await requireOwner();
  const result = await updateVerificationStatus(id, session.user.id, status, badge);
  revalidatePath("/professional");
  revalidatePath("/profile");
  return { success: true, data: result };
}

export async function getProfileStatsAction() {
  const session = await requireOwner();
  return getProfileStats(session.user.id);
}

export async function getProfileAnalyticsAction() {
  const session = await requireOwner();
  return getProfileAnalytics(session.user.id);
}

export async function generateAiProfileSummaryAction() {
  const session = await requireOwner();
  return generateAiProfileSummary(session.user.id);
}

export async function analyzeProfessionalIdentityScoreAction() {
  const session = await requireOwner();
  const { analyzeProfessionalIdentityScore } = await import("../services/professional-service");
  return analyzeProfessionalIdentityScore(session.user.id);
}

export async function generateAiProfessionalBioAction(targetType: "PROFESSIONAL" | "RESEARCH" | "SPEAKER" = "PROFESSIONAL") {
  const session = await requireOwner();
  const { generateAiProfessionalBio } = await import("../services/professional-service");
  return generateAiProfessionalBio(session.user.id, targetType);
}

export async function verifyProfessionalLinksAndHealthAction() {
  const session = await requireOwner();
  const { verifyProfessionalLinksAndHealth } = await import("../services/professional-service");
  return verifyProfessionalLinksAndHealth(session.user.id);
}

