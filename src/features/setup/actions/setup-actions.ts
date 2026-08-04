"use server";

import {
  executeInitialSetup,
  fetchNeonProjectsFromToken,
  getSetupStatus,
  pingDatabase,
  SetupPayload,
} from "@/features/setup/services/setup-service";

export async function checkSetupStatusAction() {
  return getSetupStatus();
}

export async function pingDatabaseAction(customDbUrl?: string) {
  return pingDatabase(customDbUrl);
}

export async function fetchNeonProjectsAction(apiToken: string) {
  return fetchNeonProjectsFromToken(apiToken);
}

export async function submitInitialSetupAction(payload: SetupPayload) {
  try {
    const result = await executeInitialSetup(payload);
    return { success: true, data: result };
  } catch (error: any) {
    return { success: false, error: error.message || "Initial setup failed." };
  }
}
