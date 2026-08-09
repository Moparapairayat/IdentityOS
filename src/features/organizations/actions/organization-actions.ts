"use server";

import { revalidatePath } from "next/cache";
import { requireOwner } from "@/lib/auth/require-owner";
import { organizationSchema, OrganizationValues } from "../schemas/organization-schema";
import {
  createOrganization,
  deleteOrganization,
  getUserOrganizations,
  updateOrganization,
} from "../services/organization-service";

export async function getOrganizationsAction(category?: string) {
  const session = await requireOwner();
  return getUserOrganizations(session.user.id, category);
}

export async function createOrganizationAction(values: OrganizationValues) {
  const session = await requireOwner();
  const data = organizationSchema.parse(values);
  const result = await createOrganization(session.user.id, data);
  revalidatePath("/organizations");
  revalidatePath("/certificates");
  revalidatePath("/academic");
  revalidatePath("/career");
  return result;
}

export async function updateOrganizationAction(id: string, values: Partial<OrganizationValues>) {
  const session = await requireOwner();
  const result = await updateOrganization(session.user.id, id, values);
  revalidatePath("/organizations");
  revalidatePath("/certificates");
  revalidatePath("/academic");
  revalidatePath("/career");
  return result;
}

export async function deleteOrganizationAction(id: string) {
  const session = await requireOwner();
  const result = await deleteOrganization(session.user.id, id);
  revalidatePath("/organizations");
  revalidatePath("/certificates");
  revalidatePath("/academic");
  revalidatePath("/career");
  return result;
}

export async function syncUserOrganizationsAction() {
  const session = await requireOwner();
  const { syncUserOrganizationsFromRecords } = await import("../services/organization-service");
  const result = await syncUserOrganizationsFromRecords(session.user.id);
  revalidatePath("/organizations");
  revalidatePath("/certificates");
  revalidatePath("/academic");
  return result;
}

export async function getCustomCategoriesAction() {
  const session = await requireOwner();
  const { getUserCustomCategories } = await import("../services/organization-service");
  return getUserCustomCategories(session.user.id);
}

export async function createCustomCategoryAction(label: string, description?: string) {
  const session = await requireOwner();
  const { createCustomCategoryDB } = await import("../services/organization-service");
  const result = await createCustomCategoryDB(session.user.id, label, description);
  revalidatePath("/organizations");
  return result;
}

export async function updateCustomCategoryAction(id: string, label: string, description?: string) {
  const session = await requireOwner();
  const { updateCustomCategoryDB } = await import("../services/organization-service");
  const result = await updateCustomCategoryDB(session.user.id, id, label, description);
  revalidatePath("/organizations");
  return result;
}

export async function deleteCustomCategoryAction(id: string) {
  const session = await requireOwner();
  const { deleteCustomCategoryDB } = await import("../services/organization-service");
  const result = await deleteCustomCategoryDB(session.user.id, id);
  revalidatePath("/organizations");
  return result;
}
