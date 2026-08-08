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
  revalidatePath("/certificates");
  revalidatePath("/academic");
  revalidatePath("/career");
  return result;
}

export async function updateOrganizationAction(id: string, values: Partial<OrganizationValues>) {
  const session = await requireOwner();
  const result = await updateOrganization(session.user.id, id, values);
  revalidatePath("/certificates");
  revalidatePath("/academic");
  revalidatePath("/career");
  return result;
}

export async function deleteOrganizationAction(id: string) {
  const session = await requireOwner();
  const result = await deleteOrganization(session.user.id, id);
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
