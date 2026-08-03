"use server";

import { revalidatePath } from "next/cache";
import { requireOwner } from "@/lib/auth/require-owner";
import {
  systemApiKeySchema,
  systemAutomationRuleSchema,
  systemWebhookSchema,
} from "@/features/system/schemas/system-schema";
import {
  createAutomationRule,
  createSystemApiKey,
  createSystemWebhook,
  deleteSystemApiKey,
  deleteSystemWebhook,
  exportFullIdentityOSPackage,
  getAutomationRules,
  getNotifications,
  getSystemApiKeys,
  getSystemAuditLogs,
  getSystemHealthStatus,
  getSystemWebhooks,
  recordAuditLog,
} from "@/features/system/services/system-service";

export async function getSystemHealthStatusAction() {
  const session = await requireOwner();
  return getSystemHealthStatus(session.user.id);
}

export async function getAutomationRulesAction() {
  const session = await requireOwner();
  return getAutomationRules(session.user.id);
}

export async function createAutomationRuleAction(values: any) {
  const session = await requireOwner();
  const parsed = systemAutomationRuleSchema.parse(values);
  const result = await createAutomationRule(session.user.id, parsed);
  await recordAuditLog(session.user.id, "CREATE_AUTOMATION_RULE", "AutomationRule", parsed.name);
  revalidatePath("/settings");
  return { success: true, data: result };
}

export async function getNotificationsAction() {
  const session = await requireOwner();
  return getNotifications(session.user.id);
}

export async function getSystemApiKeysAction() {
  const session = await requireOwner();
  return getSystemApiKeys(session.user.id);
}

export async function createSystemApiKeyAction(values: any) {
  const session = await requireOwner();
  const parsed = systemApiKeySchema.parse(values);
  const result = await createSystemApiKey(session.user.id, parsed);
  await recordAuditLog(session.user.id, "CREATE_API_KEY", "ApiKey", parsed.name);
  revalidatePath("/settings");
  return { success: true, data: result };
}

export async function deleteSystemApiKeyAction(id: string) {
  const session = await requireOwner();
  await deleteSystemApiKey(id, session.user.id);
  await recordAuditLog(session.user.id, "DELETE_API_KEY", "ApiKey", id);
  revalidatePath("/settings");
  return { success: true };
}

export async function getSystemWebhooksAction() {
  const session = await requireOwner();
  return getSystemWebhooks(session.user.id);
}

export async function createSystemWebhookAction(values: any) {
  const session = await requireOwner();
  const parsed = systemWebhookSchema.parse(values);
  const result = await createSystemWebhook(session.user.id, parsed);
  await recordAuditLog(session.user.id, "CREATE_WEBHOOK", "Webhook", parsed.name);
  revalidatePath("/settings");
  return { success: true, data: result };
}

export async function deleteSystemWebhookAction(id: string) {
  const session = await requireOwner();
  await deleteSystemWebhook(id, session.user.id);
  await recordAuditLog(session.user.id, "DELETE_WEBHOOK", "Webhook", id);
  revalidatePath("/settings");
  return { success: true };
}

export async function getSystemAuditLogsAction() {
  const session = await requireOwner();
  return getSystemAuditLogs(session.user.id);
}

export async function exportFullIdentityOSPackageAction() {
  const session = await requireOwner();
  const pkg = await exportFullIdentityOSPackage(session.user.id);
  await recordAuditLog(session.user.id, "EXPORT_FULL_PACKAGE", "SystemBackup", "Full JSON Backup Exported");
  return pkg;
}

export async function generateEnterpriseSecurityReportAction() {
  const session = await requireOwner();
  const { generateEnterpriseSecurityReport } = await import("../services/system-service");
  return generateEnterpriseSecurityReport(session.user.id);
}

export async function getSystemObservabilityMetricsAction() {
  const session = await requireOwner();
  const { getSystemObservabilityMetrics } = await import("../services/system-service");
  return getSystemObservabilityMetrics(session.user.id);
}

export async function triggerAiAutomationWorkflowAction(workflowType: string) {
  const session = await requireOwner();
  const { triggerAiAutomationWorkflow } = await import("../services/system-service");
  return triggerAiAutomationWorkflow(session.user.id, workflowType);
}

