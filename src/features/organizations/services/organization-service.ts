import { prisma } from "@/lib/prisma";
import { OrganizationValues } from "../schemas/organization-schema";

export async function getUserOrganizations(userId: string, category?: string) {
  const where: any = { userId };
  if (category && category !== "ALL") {
    where.category = category;
  }

  return prisma.organization.findMany({
    where,
    orderBy: { name: "asc" },
  });
}

export async function getOrganizationById(userId: string, id: string) {
  return prisma.organization.findFirst({
    where: { id, userId },
  });
}

export async function createOrganization(userId: string, data: OrganizationValues) {
  return prisma.organization.create({
    data: {
      userId,
      name: data.name.trim(),
      code: data.code?.trim() || null,
      logoUrl: data.logoUrl?.trim() || null,
      websiteUrl: data.websiteUrl?.trim() || null,
      category: data.category || "OTHER",
      country: data.country?.trim() || null,
      description: data.description?.trim() || null,
      isVerified: Boolean(data.isVerified),
    },
  });
}

export async function updateOrganization(
  userId: string,
  id: string,
  data: Partial<OrganizationValues>
) {
  const existing = await getOrganizationById(userId, id);
  if (!existing) {
    throw new Error("Organization not found");
  }

  return prisma.organization.update({
    where: { id },
    data: {
      name: data.name !== undefined ? data.name.trim() : undefined,
      code: data.code !== undefined ? (data.code?.trim() || null) : undefined,
      logoUrl: data.logoUrl !== undefined ? (data.logoUrl?.trim() || null) : undefined,
      websiteUrl: data.websiteUrl !== undefined ? (data.websiteUrl?.trim() || null) : undefined,
      category: data.category !== undefined ? data.category : undefined,
      country: data.country !== undefined ? (data.country?.trim() || null) : undefined,
      description: data.description !== undefined ? (data.description?.trim() || null) : undefined,
      isVerified: data.isVerified !== undefined ? Boolean(data.isVerified) : undefined,
    },
  });
}

export async function deleteOrganization(userId: string, id: string) {
  const existing = await getOrganizationById(userId, id);
  if (!existing) {
    throw new Error("Organization not found");
  }

  return prisma.organization.delete({
    where: { id },
  });
}

export async function ensureOrganization(
  userId: string,
  name: string,
  category: "UNIVERSITY_COLLEGE" | "COMPANY_EMPLOYER" | "ONLINE_PLATFORM" | "CERTIFICATION_BODY" | "OTHER" = "OTHER",
  logoUrl?: string | null
) {
  if (!name || !name.trim()) return null;
  const trimmedName = name.trim();

  const existing = await prisma.organization.findFirst({
    where: {
      userId,
      name: { equals: trimmedName, mode: "insensitive" },
    },
  });

  if (existing) {
    if (logoUrl && !existing.logoUrl) {
      await prisma.organization.update({
        where: { id: existing.id },
        data: { logoUrl: logoUrl.trim() },
      });
    }
    return existing;
  }

  return prisma.organization.create({
    data: {
      userId,
      name: trimmedName,
      category,
      logoUrl: logoUrl?.trim() || null,
    },
  });
}

export async function syncUserOrganizationsFromRecords(userId: string) {
  const [certs, academics] = await Promise.all([
    prisma.professionalCertificate.findMany({
      where: { userId, deletedAt: null },
      select: { id: true, issuer: true, issuerLogo: true, organizationId: true },
    }),
    prisma.academicRecord.findMany({
      where: { userId, deletedAt: null },
      select: { id: true, institution: true, organizationId: true },
    }),
  ]);

  let syncedCount = 0;

  for (const cert of certs) {
    if (cert.issuer) {
      const org = await ensureOrganization(userId, cert.issuer, "CERTIFICATION_BODY", cert.issuerLogo);
      if (org && (cert as any).organizationId !== org.id) {
        await prisma.professionalCertificate.update({
          where: { id: cert.id },
          data: { organizationId: org.id } as any,
        });
        syncedCount++;
      }
    }
  }

  for (const acad of academics) {
    if (acad.institution) {
      const org = await ensureOrganization(userId, acad.institution, "UNIVERSITY_COLLEGE");
      if (org && (acad as any).organizationId !== org.id) {
        await prisma.academicRecord.update({
          where: { id: acad.id },
          data: { organizationId: org.id } as any,
        });
        syncedCount++;
      }
    }
  }

  return { syncedCount };
}
