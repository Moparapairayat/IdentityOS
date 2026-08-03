import { Prisma } from "../../../../prisma/generated/client";
import { prisma } from "@/lib/prisma";
import {
  ShareQueryValues,
  ShareLinkValues,
  SharePackageValues,
  shareQuerySchema,
} from "@/features/share/schemas/share-schema";

export async function getShareLinks(
  userId: string,
  rawQuery: Partial<ShareQueryValues> = {}
) {
  const query = shareQuerySchema.parse(rawQuery);
  const {
    search,
    recipientType,
    permissionType,
    isActive,
    isArchived = false,
    sortBy = "newest",
    page = 1,
    limit = 30,
  } = query;

  const where: Prisma.ShareLinkWhereInput = {
    userId,
    deletedAt: null,
    isArchived,
  };

  if (recipientType) {
    where.recipientType = recipientType;
  }

  if (permissionType) {
    where.permissionType = permissionType;
  }

  if (isActive !== undefined) {
    where.isActive = isActive;
  }

  if (search && search.trim() !== "") {
    const term = search.trim();
    where.OR = [
      { title: { contains: term, mode: "insensitive" } },
      { targetRecipient: { contains: term, mode: "insensitive" } },
      { description: { contains: term, mode: "insensitive" } },
      { token: { contains: term, mode: "insensitive" } },
      { slug: { contains: term, mode: "insensitive" } },
    ];
  }

  let orderBy: Prisma.ShareLinkOrderByWithRelationInput = { createdAt: "desc" };

  switch (sortBy) {
    case "views":
      orderBy = { currentViews: "desc" };
      break;
    case "title":
      orderBy = { title: "asc" };
      break;
    case "oldest":
      orderBy = { createdAt: "asc" };
      break;
    case "newest":
    default:
      orderBy = { createdAt: "desc" };
      break;
  }

  const skip = (page - 1) * limit;

  const [records, total] = await Promise.all([
    prisma.shareLink.findMany({
      where,
      orderBy,
      skip,
      take: limit,
      include: {
        package: true,
        _count: {
          select: { accessLogs: true },
        },
      },
    }),
    prisma.shareLink.count({ where }),
  ]);

  return {
    records,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function getShareLinkById(id: string, userId: string) {
  return prisma.shareLink.findFirst({
    where: { id, userId, deletedAt: null },
    include: { package: true, accessLogs: { orderBy: { createdAt: "desc" }, take: 20 } },
  });
}

export async function createShareLink(userId: string, data: ShareLinkValues) {
  const token = `sl-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https://identityos.org/access/${token}`;
  const verificationId = `IDV-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;

  return prisma.shareLink.create({
    data: {
      ...data,
      passwordHash: data.password || undefined,
      token,
      qrCodeUrl,
      verificationId,
      userId,
    },
  });
}

export async function updateShareLink(
  id: string,
  userId: string,
  data: Partial<ShareLinkValues>
) {
  const existing = await prisma.shareLink.findFirst({
    where: { id, userId, deletedAt: null },
  });

  if (!existing) throw new Error("Share link not found");

  return prisma.shareLink.update({
    where: { id },
    data: {
      ...data,
      passwordHash: data.password !== undefined ? data.password : existing.passwordHash,
    },
  });
}

export async function revokeShareLink(id: string, userId: string) {
  return prisma.shareLink.updateMany({
    where: { id, userId, deletedAt: null },
    data: { isActive: false },
  });
}

export async function softDeleteShareLink(id: string, userId: string) {
  return prisma.shareLink.updateMany({
    where: { id, userId, deletedAt: null },
    data: { deletedAt: new Date(), isActive: false },
  });
}

export async function archiveShareLink(id: string, userId: string) {
  return prisma.shareLink.updateMany({
    where: { id, userId, deletedAt: null },
    data: { isArchived: true },
  });
}

export async function unarchiveShareLink(id: string, userId: string) {
  return prisma.shareLink.updateMany({
    where: { id, userId, deletedAt: null },
    data: { isArchived: false },
  });
}

// Package Builder Services
export async function getSharePackages(userId: string) {
  return prisma.sharePackage.findMany({
    where: { userId, deletedAt: null, isArchived: false },
    orderBy: { createdAt: "desc" },
  });
}

export async function createSharePackage(userId: string, data: SharePackageValues) {
  return prisma.sharePackage.create({
    data: {
      ...data,
      itemReferences: (data.itemReferences || {}) as any,
      userId,
    },
  });
}

export async function updateSharePackage(
  id: string,
  userId: string,
  data: Partial<SharePackageValues>
) {
  return prisma.sharePackage.updateMany({
    where: { id, userId, deletedAt: null },
    data: {
      ...data,
      itemReferences: data.itemReferences ? (data.itemReferences as any) : undefined,
    },
  });
}

export async function softDeleteSharePackage(id: string, userId: string) {
  return prisma.sharePackage.updateMany({
    where: { id, userId, deletedAt: null },
    data: { deletedAt: new Date() },
  });
}

// Public Access Token Resolver
export async function resolvePublicShareByToken(
  tokenOrSlug: string,
  visitorMeta?: { ip?: string; userAgent?: string; country?: string }
) {
  const link = await prisma.shareLink.findFirst({
    where: {
      OR: [{ token: tokenOrSlug }, { slug: tokenOrSlug }],
      deletedAt: null,
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          image: true,
        },
      },
    },
  });

  if (!link) {
    return { status: "NOT_FOUND", message: "Share link does not exist or has been deleted." };
  }

  if (!link.isActive) {
    await prisma.shareAccessLog.create({
      data: {
        shareLinkId: link.id,
        userId: link.userId,
        eventType: "REVOKED_ATTEMPT",
        visitorIp: visitorMeta?.ip || "127.0.0.1",
        userAgent: visitorMeta?.userAgent || "Browser",
        country: visitorMeta?.country || "United States",
      },
    });
    return { status: "REVOKED", message: "This share link has been revoked by the owner." };
  }

  if (link.expiresAt && new Date() > link.expiresAt) {
    await prisma.shareAccessLog.create({
      data: {
        shareLinkId: link.id,
        userId: link.userId,
        eventType: "EXPIRED_ATTEMPT",
        visitorIp: visitorMeta?.ip || "127.0.0.1",
        userAgent: visitorMeta?.userAgent || "Browser",
        country: visitorMeta?.country || "United States",
      },
    });
    return { status: "EXPIRED", message: "This share link has expired." };
  }

  if (link.maxViews && link.currentViews >= link.maxViews) {
    return { status: "MAX_VIEWS_REACHED", message: "Maximum view limit reached for this share link." };
  }

  if (link.isPasswordProtected) {
    return {
      status: "PASSWORD_REQUIRED",
      link: {
        id: link.id,
        token: link.token,
        title: link.title,
        targetRecipient: link.targetRecipient,
        customMessage: link.customMessage,
        isWatermarked: link.isWatermarked,
        watermarkText: link.watermarkText,
      },
    };
  }

  // Increment view count and log access
  await Promise.all([
    prisma.shareLink.update({
      where: { id: link.id },
      data: { currentViews: { increment: 1 } },
    }),
    prisma.shareAccessLog.create({
      data: {
        shareLinkId: link.id,
        userId: link.userId,
        eventType: "VIEW",
        visitorIp: visitorMeta?.ip || "127.0.0.1",
        userAgent: visitorMeta?.userAgent || "Browser",
        country: visitorMeta?.country || "United States",
      },
    }),
  ]);

  // Fetch permitted module evidence items
  const [profile, academics, certs, research, projects, skills, resumes, experiences] = await Promise.all([
    prisma.ownerProfile.findUnique({ where: { userId: link.userId } }),
    prisma.academicRecord.findMany({ where: { userId: link.userId, deletedAt: null } }),
    prisma.professionalCertificate.findMany({ where: { userId: link.userId, deletedAt: null } }),
    prisma.researchPaper.findMany({ where: { userId: link.userId, deletedAt: null } }),
    prisma.project.findMany({ where: { userId: link.userId, deletedAt: null } }),
    prisma.skill.findMany({ where: { userId: link.userId, deletedAt: null } }),
    prisma.resume.findMany({ where: { userId: link.userId, deletedAt: null } }),
    prisma.careerExperience.findMany({ where: { userId: link.userId, deletedAt: null } }),
  ]);

  return {
    status: "GRANTED",
    link,
    data: {
      ownerName: link.user.name,
      ownerEmail: link.user.email,
      ownerImage: link.user.image,
      profile,
      academics,
      certificates: certs,
      research,
      projects,
      skills,
      resumes,
      experiences,
    },
  };
}

export async function unlockPublicShareWithPassword(
  token: string,
  passwordAttempt: string,
  visitorMeta?: { ip?: string; userAgent?: string; country?: string }
) {
  const link = await prisma.shareLink.findFirst({
    where: { token, deletedAt: null },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          image: true,
        },
      },
    },
  });

  if (!link) {
    return { status: "NOT_FOUND", message: "Share link not found" };
  }

  if (link.passwordHash !== passwordAttempt && link.accessPin !== passwordAttempt) {
    await prisma.shareAccessLog.create({
      data: {
        shareLinkId: link.id,
        userId: link.userId,
        eventType: "FAILED_PASSWORD",
        visitorIp: visitorMeta?.ip || "127.0.0.1",
        userAgent: visitorMeta?.userAgent || "Browser",
        country: visitorMeta?.country || "United States",
      },
    });
    return { status: "INVALID_PASSWORD", message: "Incorrect password or access PIN." };
  }

  await Promise.all([
    prisma.shareLink.update({
      where: { id: link.id },
      data: { currentViews: { increment: 1 } },
    }),
    prisma.shareAccessLog.create({
      data: {
        shareLinkId: link.id,
        userId: link.userId,
        eventType: "VIEW",
        visitorIp: visitorMeta?.ip || "127.0.0.1",
        userAgent: visitorMeta?.userAgent || "Browser",
        country: visitorMeta?.country || "United States",
      },
    }),
  ]);

  const [profile, academics, certs, research, projects, skills, resumes, experiences] = await Promise.all([
    prisma.ownerProfile.findUnique({ where: { userId: link.userId } }),
    prisma.academicRecord.findMany({ where: { userId: link.userId, deletedAt: null } }),
    prisma.professionalCertificate.findMany({ where: { userId: link.userId, deletedAt: null } }),
    prisma.researchPaper.findMany({ where: { userId: link.userId, deletedAt: null } }),
    prisma.project.findMany({ where: { userId: link.userId, deletedAt: null } }),
    prisma.skill.findMany({ where: { userId: link.userId, deletedAt: null } }),
    prisma.resume.findMany({ where: { userId: link.userId, deletedAt: null } }),
    prisma.careerExperience.findMany({ where: { userId: link.userId, deletedAt: null } }),
  ]);

  return {
    status: "GRANTED",
    link,
    data: {
      ownerName: link.user.name,
      ownerEmail: link.user.email,
      ownerImage: link.user.image,
      profile,
      academics,
      certificates: certs,
      research,
      projects,
      skills,
      resumes,
      experiences,
    },
  };
}

// Access Logs & Analytics
export async function getAccessLogs(userId: string) {
  return prisma.shareAccessLog.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: 50,
    include: {
      shareLink: {
        select: { title: true, token: true, recipientType: true },
      },
    },
  });
}

export async function getShareStats(userId: string) {
  const [links, packages, logs] = await Promise.all([
    prisma.shareLink.findMany({ where: { userId, deletedAt: null, isArchived: false } }),
    prisma.sharePackage.findMany({ where: { userId, deletedAt: null, isArchived: false } }),
    prisma.shareAccessLog.findMany({ where: { userId } }),
  ]);

  const activeLinks = links.filter((l) => l.isActive).length;
  const totalViews = links.reduce((acc, l) => acc + l.currentViews, 0);
  const passwordProtectedCount = links.filter((l) => l.isPasswordProtected).length;
  const totalPackages = packages.length;

  return {
    activeLinks,
    totalLinks: links.length,
    totalViews,
    passwordProtectedCount,
    totalPackages,
    totalLogsCount: logs.length,
  };
}

export async function getShareAnalytics(userId: string) {
  const [links, logs] = await Promise.all([
    prisma.shareLink.findMany({ where: { userId, deletedAt: null } }),
    prisma.shareAccessLog.findMany({ where: { userId } }),
  ]);

  const recipientCounts: Record<string, number> = {};
  const countryCounts: Record<string, number> = {};
  const eventCounts: Record<string, number> = {};

  links.forEach((l) => {
    const rType = l.recipientType.replace(/_/g, " ");
    recipientCounts[rType] = (recipientCounts[rType] || 0) + 1;
  });

  logs.forEach((log) => {
    const country = log.country || "United States";
    countryCounts[country] = (countryCounts[country] || 0) + 1;

    const event = log.eventType;
    eventCounts[event] = (eventCounts[event] || 0) + 1;
  });

  return {
    recipientChartData: Object.entries(recipientCounts).map(([name, count]) => ({ name, count })),
    countryChartData: Object.entries(countryCounts).map(([name, count]) => ({ name, count })),
    eventChartData: Object.entries(eventCounts).map(([name, count]) => ({ name, count })),
    totalLinks: links.length,
  };
}

export async function runAiPrivacyCheck(userId: string) {
  const links = await prisma.shareLink.findMany({
    where: { userId, deletedAt: null, isActive: true },
  });

  const risks: any[] = [];
  links.forEach((l) => {
    if (!l.isPasswordProtected && !l.expiresAt) {
      risks.push({
        linkId: l.id,
        title: l.title,
        severity: "HIGH",
        issue: "Permanent link with no password protection or expiry date.",
        recommendation: "Set an expiry date or add a password protection PIN.",
      });
    } else if (l.allowedModules.length > 6) {
      risks.push({
        linkId: l.id,
        title: l.title,
        severity: "MEDIUM",
        issue: "Broad scope permission accessing 6+ identity modules.",
        recommendation: "Restrict permitted modules to specific job/academic package scope.",
      });
    }
  });

  return {
    totalActive: links.length,
    riskCount: risks.length,
    risks,
    safetyScore: Math.max(60, 100 - risks.length * 15),
  };
}
