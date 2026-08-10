import { prisma } from "@/lib/prisma";
import { OrganizationCategory } from "../../../../prisma/generated/client";
import { OrganizationValues } from "../schemas/organization-schema";

export const DEFAULT_PRESET_ORGANIZATIONS = [
  // CERTIFICATION_BODY / ONLINE_PLATFORM
  { name: "Google", category: "CERTIFICATION_BODY" as const, logoUrl: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg", websiteUrl: "https://google.com" },
  { name: "Microsoft", category: "CERTIFICATION_BODY" as const, logoUrl: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg", websiteUrl: "https://microsoft.com" },
  { name: "Amazon Web Services (AWS)", category: "CERTIFICATION_BODY" as const, code: "AWS", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg", websiteUrl: "https://aws.amazon.com" },
  { name: "Cisco", category: "CERTIFICATION_BODY" as const, logoUrl: "https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg", websiteUrl: "https://cisco.com" },
  { name: "IBM", category: "CERTIFICATION_BODY" as const, logoUrl: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg", websiteUrl: "https://ibm.com" },
  { name: "Oracle", category: "CERTIFICATION_BODY" as const, logoUrl: "https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg", websiteUrl: "https://oracle.com" },
  { name: "Meta", category: "CERTIFICATION_BODY" as const, logoUrl: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg", websiteUrl: "https://meta.com" },
  { name: "Coursera", category: "ONLINE_PLATFORM" as const, logoUrl: "https://upload.wikimedia.org/wikipedia/commons/9/97/Coursera-Logo_600x600.svg", websiteUrl: "https://coursera.org" },
  { name: "edX", category: "ONLINE_PLATFORM" as const, logoUrl: "https://upload.wikimedia.org/wikipedia/commons/8/8f/EdX_logo.svg", websiteUrl: "https://edx.org" },
  { name: "Udemy", category: "ONLINE_PLATFORM" as const, logoUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Udemy_logo.svg", websiteUrl: "https://udemy.com" },
  { name: "DataCamp", category: "ONLINE_PLATFORM" as const, logoUrl: "https://upload.wikimedia.org/wikipedia/commons/0/0e/DataCamp_logo.svg", websiteUrl: "https://datacamp.com" },
  { name: "LinkedIn Learning", category: "ONLINE_PLATFORM" as const, logoUrl: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png", websiteUrl: "https://linkedin.com/learning" },
  { name: "Codecademy", category: "ONLINE_PLATFORM" as const, logoUrl: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Codecademy.svg", websiteUrl: "https://codecademy.com" },

  // UNIVERSITY_COLLEGE
  { name: "BUET", category: "UNIVERSITY_COLLEGE" as const, code: "BUET", logoUrl: "https://upload.wikimedia.org/wikipedia/en/9/9f/BUET_LOGO.svg", websiteUrl: "https://buet.ac.bd", country: "Bangladesh" },
  { name: "Daffodil International University", category: "UNIVERSITY_COLLEGE" as const, code: "DIU", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/f/f6/Daffodil_International_University_Logo.svg", websiteUrl: "https://daffodilvarsity.edu.bd", country: "Bangladesh" },
  { name: "University of Dhaka", category: "UNIVERSITY_COLLEGE" as const, code: "DU", logoUrl: "https://upload.wikimedia.org/wikipedia/en/b/b2/University_of_Dhaka_logo.svg", websiteUrl: "https://du.ac.bd", country: "Bangladesh" },
  { name: "North South University", category: "UNIVERSITY_COLLEGE" as const, code: "NSU", logoUrl: "https://upload.wikimedia.org/wikipedia/en/d/d7/North_South_University_Monogram.svg", websiteUrl: "https://northsouth.edu", country: "Bangladesh" },
  { name: "BRAC University", category: "UNIVERSITY_COLLEGE" as const, code: "BRACU", logoUrl: "https://upload.wikimedia.org/wikipedia/en/2/23/BRAC_University_logo.svg", websiteUrl: "https://bracu.ac.bd", country: "Bangladesh" },
  { name: "Stanford University", category: "UNIVERSITY_COLLEGE" as const, code: "STANFORD", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Seal_of_Leland_Stanford_Junior_University.svg", websiteUrl: "https://stanford.edu", country: "United States" },
  { name: "Massachusetts Institute of Technology (MIT)", category: "UNIVERSITY_COLLEGE" as const, code: "MIT", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/0/0c/MIT_logo.svg", websiteUrl: "https://mit.edu", country: "United States" },
  { name: "Harvard University", category: "UNIVERSITY_COLLEGE" as const, code: "HARVARD", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/7/70/Harvard_University_logo.svg", websiteUrl: "https://harvard.edu", country: "United States" },
  { name: "University of Oxford", category: "UNIVERSITY_COLLEGE" as const, code: "OXFORD", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/f/ff/Oxford-University-Circlet.svg", websiteUrl: "https://ox.ac.uk", country: "United Kingdom" },
];

export async function seedPresetOrganizationsForUser(userId: string) {
  let createdCount = 0;
  for (const preset of DEFAULT_PRESET_ORGANIZATIONS) {
    const existing = await prisma.organization.findFirst({
      where: {
        userId,
        name: { equals: preset.name.trim(), mode: "insensitive" },
      },
    });

    if (!existing) {
      await prisma.organization.create({
        data: {
          userId,
          name: preset.name,
          category: preset.category,
          code: (preset as any).code || null,
          logoUrl: preset.logoUrl,
          websiteUrl: preset.websiteUrl,
          country: (preset as any).country || null,
          isVerified: true,
        },
      });
      createdCount++;
    }
  }
  return { createdCount };
}

export async function getUserOrganizations(userId: string, category?: string) {
  const count = await prisma.organization.count({ where: { userId } });
  if (count === 0) {
    await seedPresetOrganizationsForUser(userId);
    await syncUserOrganizationsFromRecords(userId);
  }

  const where: any = { userId };
  if (category && category !== "ALL") {
    where.category = category;
  }

  const rawOrgs = await prisma.organization.findMany({
    where,
    orderBy: { name: "asc" },
  });

  // Deduplicate organizations by case-insensitive name to prevent dropdown duplication
  const uniqueOrgsMap = new Map<string, any>();
  for (const org of rawOrgs) {
    const cleanKey = org.name.trim().toLowerCase();
    if (!uniqueOrgsMap.has(cleanKey)) {
      uniqueOrgsMap.set(cleanKey, org);
    } else {
      const existing = uniqueOrgsMap.get(cleanKey);
      if ((!existing.logoUrl && org.logoUrl) || (!existing.isVerified && org.isVerified)) {
        uniqueOrgsMap.set(cleanKey, org);
      }
    }
  }

  return Array.from(uniqueOrgsMap.values());
}

export async function getOrganizationById(userId: string, id: string) {
  return prisma.organization.findFirst({
    where: { id, userId },
  });
}

export async function createOrganization(userId: string, data: OrganizationValues) {
  const trimmedName = data.name.trim();

  // Prevent creating duplicate DB organization if already exists
  const existing = await prisma.organization.findFirst({
    where: {
      userId,
      name: { equals: trimmedName, mode: "insensitive" },
    },
  });

  if (existing) {
    return prisma.organization.update({
      where: { id: existing.id },
      data: {
        code: data.code?.trim() || existing.code,
        logoUrl: data.logoUrl?.trim() || existing.logoUrl,
        websiteUrl: data.websiteUrl?.trim() || existing.websiteUrl,
        category: (data.category || existing.category) as OrganizationCategory,
        country: data.country?.trim() || existing.country,
        description: data.description?.trim() || existing.description,
      },
    });
  }

  return prisma.organization.create({
    data: {
      userId,
      name: trimmedName,
      code: data.code?.trim() || null,
      logoUrl: data.logoUrl?.trim() || null,
      websiteUrl: data.websiteUrl?.trim() || null,
      category: (data.category || "OTHER") as OrganizationCategory,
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

  const updatedOrg = await prisma.organization.update({
    where: { id },
    data: {
      name: data.name !== undefined ? data.name.trim() : undefined,
      code: data.code !== undefined ? (data.code?.trim() || null) : undefined,
      logoUrl: data.logoUrl !== undefined ? (data.logoUrl?.trim() || null) : undefined,
      websiteUrl: data.websiteUrl !== undefined ? (data.websiteUrl?.trim() || null) : undefined,
      category: data.category !== undefined ? (data.category as OrganizationCategory) : undefined,
      country: data.country !== undefined ? (data.country?.trim() || null) : undefined,
      description: data.description !== undefined ? (data.description?.trim() || null) : undefined,
      isVerified: data.isVerified !== undefined ? Boolean(data.isVerified) : undefined,
    },
  });

  const newLogoUrl = data.logoUrl !== undefined ? (data.logoUrl?.trim() || null) : undefined;
  const newName = data.name !== undefined ? data.name.trim() : undefined;

  // Always update linked Academic Records and Certificates when organization changes
  const academicUpdateData: any = {};
  if (newLogoUrl !== undefined) academicUpdateData.institutionLogo = newLogoUrl;
  if (newName !== undefined) academicUpdateData.institution = newName;

  if (Object.keys(academicUpdateData).length > 0) {
    await prisma.academicRecord.updateMany({
      where: {
        userId,
        OR: [
          { organizationId: id },
          { institution: { equals: existing.name.trim(), mode: "insensitive" } },
        ],
      },
      data: academicUpdateData,
    });
  }

  const certUpdateData: any = {};
  if (newLogoUrl !== undefined) certUpdateData.issuerLogo = newLogoUrl;
  if (newName !== undefined) certUpdateData.issuer = newName;

  if (Object.keys(certUpdateData).length > 0) {
    await prisma.professionalCertificate.updateMany({
      where: {
        userId,
        OR: [
          { organizationId: id },
          { issuer: { equals: existing.name.trim(), mode: "insensitive" } },
        ],
      },
      data: certUpdateData,
    });
  }

  return updatedOrg;
}

export async function deleteOrganization(userId: string, id: string) {
  const existing = await getOrganizationById(userId, id);
  if (!existing) {
    throw new Error("Organization not found");
  }

  // Delete organization record
  const result = await prisma.organization.delete({
    where: { id },
  });

  // Re-sync remaining records to any alternate surviving organization if available
  await syncUserOrganizationsFromRecords(userId);

  return result;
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

export async function getUserCustomCategories(userId: string) {
  return (prisma as any).organizationCategoryItem.findMany({
    where: { userId },
    orderBy: { createdAt: "asc" },
  });
}

export async function createCustomCategoryDB(userId: string, label: string, description?: string) {
  return (prisma as any).organizationCategoryItem.create({
    data: {
      userId,
      label: label.trim(),
      description: description?.trim() || null,
      colorClass: "bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-950/40 dark:text-pink-400 dark:border-pink-800",
    },
  });
}

export async function updateCustomCategoryDB(userId: string, id: string, label: string, description?: string) {
  return (prisma as any).organizationCategoryItem.update({
    where: { id },
    data: {
      label: label.trim(),
      description: description?.trim() || null,
    },
  });
}

export async function deleteCustomCategoryDB(userId: string, id: string) {
  return (prisma as any).organizationCategoryItem.delete({
    where: { id },
  });
}
