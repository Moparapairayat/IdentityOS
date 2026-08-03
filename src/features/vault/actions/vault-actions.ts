"use server";

import { revalidatePath } from "next/cache";
import { requireOwner } from "@/lib/auth/require-owner";
import {
  vaultQuerySchema,
  vaultDocumentSchema,
  vaultDocumentUpdateSchema,
  type VaultQueryValues,
  type VaultDocumentValues,
  type VaultDocumentUpdateValues,
} from "@/features/vault/schemas/vault-schema";
import {
  getVaultDocuments,
  getVaultDocumentById,
  createVaultDocument,
  updateVaultDocument,
  softDeleteVaultDocument,
  archiveVaultDocument,
  restoreVaultDocument,
  verifyVaultDocumentIntegrity,
  getVaultAnalytics,
  analyzeVaultIntelligence,
  getVaultAuditLog,
  getExpiringDocuments,
} from "@/features/vault/services/vault-service";

export async function getVaultDocumentsAction(query?: Partial<VaultQueryValues>) {
  const session = await requireOwner();
  const parsedQuery = vaultQuerySchema.parse(query || {});
  return getVaultDocuments(session.user.id, parsedQuery);
}

export async function getVaultDocumentByIdAction(id: string) {
  const session = await requireOwner();
  return getVaultDocumentById(id, session.user.id);
}

export async function createVaultDocumentAction(values: VaultDocumentValues) {
  const session = await requireOwner();
  const data = vaultDocumentSchema.parse(values);
  const result = await createVaultDocument(session.user.id, data);
  revalidatePath("/vault");
  return result;
}

export async function updateVaultDocumentAction(id: string, values: VaultDocumentUpdateValues) {
  const session = await requireOwner();
  const data = vaultDocumentUpdateSchema.parse(values);
  const result = await updateVaultDocument(id, session.user.id, data);
  revalidatePath("/vault");
  return result;
}

export async function deleteVaultDocumentAction(id: string) {
  const session = await requireOwner();
  const result = await softDeleteVaultDocument(id, session.user.id);
  revalidatePath("/vault");
  return result;
}

export async function archiveVaultDocumentAction(id: string) {
  const session = await requireOwner();
  const result = await archiveVaultDocument(id, session.user.id);
  revalidatePath("/vault");
  return result;
}

export async function restoreVaultDocumentAction(id: string) {
  const session = await requireOwner();
  const result = await restoreVaultDocument(id, session.user.id);
  revalidatePath("/vault");
  return result;
}

export async function verifyVaultDocumentIntegrityAction(id: string) {
  const session = await requireOwner();
  const result = await verifyVaultDocumentIntegrity(id, session.user.id);
  revalidatePath("/vault");
  return result;
}

export async function getVaultAnalyticsAction() {
  const session = await requireOwner();
  return getVaultAnalytics(session.user.id);
}

export async function analyzeVaultIntelligenceAction() {
  const session = await requireOwner();
  return analyzeVaultIntelligence(session.user.id);
}

export async function getVaultAuditLogAction(limit?: number) {
  const session = await requireOwner();
  return getVaultAuditLog(session.user.id, limit);
}

export async function getExpiringDocumentsAction(dayThreshold?: number) {
  const session = await requireOwner();
  return getExpiringDocuments(session.user.id, dayThreshold);
}
