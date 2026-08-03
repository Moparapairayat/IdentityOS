"use server";

import { revalidatePath } from "next/cache";
import { requireOwner } from "@/lib/auth/require-owner";
import {
  projectQuerySchema,
  projectSchema,
  type ProjectQueryValues,
  type ProjectValues,
} from "@/features/projects/schemas/project-schema";
import {
  archiveProject,
  createProject,
  duplicateProject,
  generateAiProjectSummary,
  getMediaGallery,
  getProjectAnalytics,
  getProjectById,
  getProjects,
  getProjectStats,
  getProjectTimeline,
  getTechnologyLibrary,
  restoreProject,
  softDeleteProject,
  toggleFeaturedProject,
  togglePinnedProject,
  unarchiveProject,
  updateProject,
} from "@/features/projects/services/project-service";

export async function getProjectsAction(query?: Partial<ProjectQueryValues>) {
  const session = await requireOwner();
  const parsedQuery = projectQuerySchema.parse(query || {});
  return getProjects(session.user.id, parsedQuery);
}

export async function getProjectByIdAction(id: string) {
  const session = await requireOwner();
  return getProjectById(id, session.user.id);
}

export async function createProjectAction(values: ProjectValues) {
  const session = await requireOwner();
  const data = projectSchema.parse(values);
  const result = await createProject(session.user.id, data);
  revalidatePath("/projects");
  revalidatePath("/portfolio");
  revalidatePath("/dashboard");
  return { success: true, data: result };
}

export async function updateProjectAction(id: string, values: Partial<ProjectValues>) {
  const session = await requireOwner();
  const result = await updateProject(id, session.user.id, values);
  revalidatePath("/projects");
  revalidatePath("/portfolio");
  revalidatePath("/dashboard");
  return { success: true, data: result };
}

export async function deleteProjectAction(id: string) {
  const session = await requireOwner();
  await softDeleteProject(id, session.user.id);
  revalidatePath("/projects");
  revalidatePath("/portfolio");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function restoreProjectAction(id: string) {
  const session = await requireOwner();
  await restoreProject(id, session.user.id);
  revalidatePath("/projects");
  revalidatePath("/portfolio");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function archiveProjectAction(id: string) {
  const session = await requireOwner();
  await archiveProject(id, session.user.id);
  revalidatePath("/projects");
  revalidatePath("/portfolio");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function unarchiveProjectAction(id: string) {
  const session = await requireOwner();
  await unarchiveProject(id, session.user.id);
  revalidatePath("/projects");
  revalidatePath("/portfolio");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function duplicateProjectAction(id: string) {
  const session = await requireOwner();
  const result = await duplicateProject(id, session.user.id);
  revalidatePath("/projects");
  revalidatePath("/portfolio");
  revalidatePath("/dashboard");
  return { success: true, data: result };
}

export async function toggleFeaturedProjectAction(id: string) {
  const session = await requireOwner();
  const result = await toggleFeaturedProject(id, session.user.id);
  revalidatePath("/projects");
  revalidatePath("/portfolio");
  revalidatePath("/dashboard");
  return { success: true, data: result };
}

export async function togglePinnedProjectAction(id: string) {
  const session = await requireOwner();
  const result = await togglePinnedProject(id, session.user.id);
  revalidatePath("/projects");
  revalidatePath("/portfolio");
  revalidatePath("/dashboard");
  return { success: true, data: result };
}

export async function getProjectStatsAction() {
  const session = await requireOwner();
  return getProjectStats(session.user.id);
}

export async function getProjectAnalyticsAction() {
  const session = await requireOwner();
  return getProjectAnalytics(session.user.id);
}

export async function getProjectTimelineAction() {
  const session = await requireOwner();
  return getProjectTimeline(session.user.id);
}

export async function getTechnologyLibraryAction() {
  const session = await requireOwner();
  return getTechnologyLibrary(session.user.id);
}

export async function getMediaGalleryAction() {
  const session = await requireOwner();
  return getMediaGallery(session.user.id);
}

export async function generateAiProjectSummaryAction(projectId: string) {
  const session = await requireOwner();
  return generateAiProjectSummary(projectId, session.user.id);
}

export async function analyzeProjectEngineeringHealthAction() {
  const session = await requireOwner();
  const { analyzeProjectEngineeringHealth } = await import("../services/project-service");
  return analyzeProjectEngineeringHealth(session.user.id);
}

export async function generateAiProjectDocumentationAction(projectId: string) {
  const session = await requireOwner();
  const { generateAiProjectDocumentation } = await import("../services/project-service");
  return generateAiProjectDocumentation(session.user.id, projectId);
}

export async function fetchRepositoryMetadataAction(repoUrl: string) {
  const session = await requireOwner();
  const { fetchRepositoryMetadata } = await import("../services/project-service");
  return fetchRepositoryMetadata(session.user.id, repoUrl);
}

