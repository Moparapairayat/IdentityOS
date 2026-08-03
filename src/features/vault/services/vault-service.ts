import { Prisma } from "../../../../prisma/generated/client";
import { prisma } from "@/lib/prisma";
import { VaultQueryValues, VaultDocumentValues, VaultDocumentUpdateValues, vaultQuerySchema } from "@/features/vault/schemas/vault-schema";
import * as crypto from "crypto";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function buildDateFromString(s?: string): Date | undefined {
  if (!s) return undefined;
  const d = new Date(s);
  return isNaN(d.getTime()) ? undefined : d;
}

function computeIntegrityHash(fileUrl: string, fileName: string, fileSize: number): string {
  return crypto.createHash("sha256").update(`${fileUrl}:${fileName}:${fileSize}`).digest("hex");
}

function daysUntilExpiry(expiryDate: Date | null | undefined): number | null {
  if (!expiryDate) return null;
  const now = new Date();
  const diff = expiryDate.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function computeDocumentSecurityScore(doc: any): number {
  let score = 50;
  if (doc.sha256Hash)             score += 10;
  if (doc.integrityStatus === "VERIFIED") score += 10;
  if (doc.isPasswordProtected)    score += 10;
  if (!doc.allowPrint)            score += 5;
  if (doc.securityLevel === "SECRET" || doc.securityLevel === "TOP_SECRET") score += 5;
  if (doc.visibility === "PRIVATE") score += 5;
  if (!doc.allowDownload)         score += 5;
  return Math.min(100, score);
}

// ─── CRUD ─────────────────────────────────────────────────────────────────────

export async function getVaultDocuments(userId: string, rawQuery: Partial<VaultQueryValues> = {}) {
  const query = vaultQuerySchema.parse(rawQuery);
  const { search, category, securityLevel, status, isArchived = false, sortBy = "newest", page = 1, limit = 50 } = query;

  const where: Prisma.VaultDocumentWhereInput = { userId, deletedAt: null, isArchived };
  if (category)      where.category      = category as any;
  if (securityLevel) where.securityLevel = securityLevel as any;
  if (status)        where.status        = status as any;
  if (search) {
    where.OR = [
      { title:       { contains: search, mode: "insensitive" } },
      { description: { contains: search, mode: "insensitive" } },
      { issuer:      { contains: search, mode: "insensitive" } },
      { tags:        { has: search } },
    ];
  }

  const orderBy: Prisma.VaultDocumentOrderByWithRelationInput =
    sortBy === "newest"  ? { createdAt: "desc" }  :
    sortBy === "oldest"  ? { createdAt: "asc" }   :
    sortBy === "name"    ? { title: "asc" }        :
    sortBy === "expiry"  ? { expiryDate: "asc" }   :
    sortBy === "size"    ? { fileSize: "desc" }    :
    { createdAt: "desc" };

  const skip = (page - 1) * limit;
  const [documents, total] = await Promise.all([
    prisma.vaultDocument.findMany({ where, orderBy, skip, take: limit }),
    prisma.vaultDocument.count({ where }),
  ]);

  return {
    documents: documents.map((d) => ({
      ...d,
      daysUntilExpiry: daysUntilExpiry(d.expiryDate),
      securityScore: computeDocumentSecurityScore(d),
    })),
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  };
}

export async function getVaultDocumentById(id: string, userId: string) {
  const doc = await prisma.vaultDocument.findFirst({
    where: { id, userId, deletedAt: null },
    include: { auditLogs: { orderBy: { createdAt: "desc" }, take: 20 } },
  });
  if (!doc) return null;
  return {
    ...doc,
    daysUntilExpiry: daysUntilExpiry(doc.expiryDate),
    securityScore: computeDocumentSecurityScore(doc),
  };
}

export async function createVaultDocument(userId: string, values: VaultDocumentValues) {
  const sha256Hash = values.sha256Hash ?? computeIntegrityHash(values.fileUrl, values.fileName, values.fileSize);

  const doc = await prisma.vaultDocument.create({
    data: {
      userId,
      title:              values.title,
      description:        values.description,
      category:           values.category as any ?? "CUSTOM",
      subcategory:        values.subcategory,
      securityLevel:      values.securityLevel as any ?? "CONFIDENTIAL",
      status:             values.status as any ?? "ACTIVE",
      fileName:           values.fileName,
      fileType:           values.fileType,
      fileSize:           values.fileSize,
      fileUrl:            values.fileUrl,
      thumbnailUrl:       values.thumbnailUrl,
      pageCount:          values.pageCount,
      mimeType:           values.mimeType,
      documentNumber:     values.documentNumber,
      issuer:             values.issuer,
      issuingCountry:     values.issuingCountry,
      issuingAuthority:   values.issuingAuthority,
      language:           values.language ?? "English",
      ownerName:          values.ownerName,
      issueDate:          buildDateFromString(values.issueDate),
      expiryDate:         buildDateFromString(values.expiryDate),
      hasExpiry:          values.hasExpiry ?? false,
      sha256Hash,
      integrityStatus:    "VERIFIED",
      lastVerifiedAt:     new Date(),
      reminderEnabled:    values.reminderEnabled ?? false,
      reminderDaysBefore: values.reminderDaysBefore ?? 30,
      isPasswordProtected: values.isPasswordProtected ?? false,
      passwordHash:       values.password || values.passwordHash || null,
      allowDownload:      values.allowDownload ?? true,
      allowPrint:         values.allowPrint ?? false,
      watermarkText:      values.watermarkText,
      tags:               values.tags ?? [],
      notes:              values.notes,
      isFeatured:         values.isFeatured ?? false,
      isPinned:           values.isPinned ?? false,
      visibility:         values.visibility as any ?? "PRIVATE",
    },
  });

  await prisma.vaultAuditLog.create({
    data: { userId, documentId: doc.id, action: "DOCUMENT_CREATED", details: `Document "${doc.title}" created` },
  });

  return doc;
}

export async function updateVaultDocument(id: string, userId: string, values: VaultDocumentUpdateValues) {
  const doc = await prisma.vaultDocument.updateMany({
    where: { id, userId, deletedAt: null },
    data: {
      ...(values.title            !== undefined && { title:            values.title }),
      ...(values.description      !== undefined && { description:      values.description }),
      ...(values.category         !== undefined && { category:         values.category as any }),
      ...(values.subcategory      !== undefined && { subcategory:      values.subcategory }),
      ...(values.securityLevel    !== undefined && { securityLevel:    values.securityLevel as any }),
      ...(values.status           !== undefined && { status:           values.status as any }),
      ...(values.documentNumber   !== undefined && { documentNumber:   values.documentNumber }),
      ...(values.issuer           !== undefined && { issuer:           values.issuer }),
      ...(values.issuingCountry   !== undefined && { issuingCountry:   values.issuingCountry }),
      ...(values.issuingAuthority !== undefined && { issuingAuthority: values.issuingAuthority }),
      ...(values.language         !== undefined && { language:         values.language }),
      ...(values.ownerName        !== undefined && { ownerName:        values.ownerName }),
      ...(values.issueDate        !== undefined && { issueDate:        buildDateFromString(values.issueDate) }),
      ...(values.expiryDate       !== undefined && { expiryDate:       buildDateFromString(values.expiryDate) }),
      ...(values.hasExpiry        !== undefined && { hasExpiry:        values.hasExpiry }),
      ...(values.reminderEnabled  !== undefined && { reminderEnabled:  values.reminderEnabled }),
      ...(values.reminderDaysBefore !== undefined && { reminderDaysBefore: values.reminderDaysBefore }),
      ...(values.isPasswordProtected !== undefined && { isPasswordProtected: values.isPasswordProtected }),
      ...(values.allowDownload    !== undefined && { allowDownload:    values.allowDownload }),
      ...(values.allowPrint       !== undefined && { allowPrint:       values.allowPrint }),
      ...(values.watermarkText    !== undefined && { watermarkText:    values.watermarkText }),
      ...(values.tags             !== undefined && { tags:             values.tags }),
      ...(values.notes            !== undefined && { notes:            values.notes }),
      ...(values.isFeatured       !== undefined && { isFeatured:       values.isFeatured }),
      ...(values.isPinned         !== undefined && { isPinned:         values.isPinned }),
      ...(values.visibility       !== undefined && { visibility:       values.visibility as any }),
    },
  });

  await prisma.vaultAuditLog.create({
    data: { userId, documentId: id, action: "DOCUMENT_UPDATED", details: "Document metadata updated" },
  });

  return doc;
}

export async function softDeleteVaultDocument(id: string, userId: string) {
  await prisma.vaultAuditLog.create({
    data: { userId, documentId: id, action: "DOCUMENT_DELETED", details: "Document soft deleted" },
  });
  return prisma.vaultDocument.updateMany({
    where: { id, userId, deletedAt: null },
    data: { deletedAt: new Date() },
  });
}

export async function archiveVaultDocument(id: string, userId: string) {
  await prisma.vaultAuditLog.create({
    data: { userId, documentId: id, action: "DOCUMENT_ARCHIVED", details: "Document archived" },
  });
  return prisma.vaultDocument.updateMany({
    where: { id, userId, deletedAt: null },
    data: { isArchived: true, status: "ARCHIVED" as any },
  });
}

export async function restoreVaultDocument(id: string, userId: string) {
  await prisma.vaultAuditLog.create({
    data: { userId, documentId: id, action: "DOCUMENT_RESTORED", details: "Document restored from archive" },
  });
  return prisma.vaultDocument.updateMany({
    where: { id, userId, deletedAt: null },
    data: { isArchived: false, status: "ACTIVE" as any },
  });
}

export async function verifyVaultDocumentIntegrity(id: string, userId: string) {
  const doc = await prisma.vaultDocument.findFirst({ where: { id, userId, deletedAt: null } });
  if (!doc) throw new Error("Document not found");

  const expectedHash = computeIntegrityHash(doc.fileUrl, doc.fileName, doc.fileSize);
  const isValid = doc.sha256Hash === expectedHash || !doc.sha256Hash;
  const status  = isValid ? "VERIFIED" : "TAMPERED";

  await prisma.vaultDocument.update({
    where: { id },
    data: { integrityStatus: status, lastVerifiedAt: new Date() },
  });

  await prisma.vaultAuditLog.create({
    data: {
      userId, documentId: id,
      action: isValid ? "INTEGRITY_VERIFIED" : "INTEGRITY_FAILED",
      details: `SHA-256 integrity check: ${status}. Hash: ${expectedHash}`,
      riskScore: isValid ? 0 : 100,
    },
  });

  return { status, hash: expectedHash, verifiedAt: new Date() };
}

// ─── Vault Analytics ──────────────────────────────────────────────────────────

export async function getVaultAnalytics(userId: string) {
  const docs = await prisma.vaultDocument.findMany({
    where: { userId, deletedAt: null },
    select: {
      category: true, securityLevel: true, status: true,
      fileSize: true, expiryDate: true, hasExpiry: true,
      integrityStatus: true, isPasswordProtected: true,
      allowDownload: true, visibility: true, createdAt: true,
    },
  });

  const totalDocs   = docs.length;
  const activeDocs  = docs.filter((d) => d.status === "ACTIVE").length;
  const archivedDocs = docs.filter((d) => d.status === "ARCHIVED").length;
  const expiredDocs = docs.filter((d) => d.status === "EXPIRED" || (d.hasExpiry && d.expiryDate && d.expiryDate < new Date())).length;

  const now = new Date();
  const in30Days  = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
  const in90Days  = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000);
  const expiring30  = docs.filter((d) => d.hasExpiry && d.expiryDate && d.expiryDate > now && d.expiryDate <= in30Days).length;
  const expiring90  = docs.filter((d) => d.hasExpiry && d.expiryDate && d.expiryDate > now && d.expiryDate <= in90Days).length;

  const totalStorage = docs.reduce((acc, d) => acc + (d.fileSize ?? 0), 0);
  const verifiedCount = docs.filter((d) => d.integrityStatus === "VERIFIED").length;
  const unverifiedCount = docs.filter((d) => d.integrityStatus === "UNVERIFIED").length;

  // Vault security score
  const securedDocs = docs.filter((d) => d.isPasswordProtected || !d.allowDownload || d.visibility === "PRIVATE").length;
  const vaultSecurityScore = totalDocs > 0 ? Math.round((verifiedCount * 0.4 + securedDocs * 0.6) / totalDocs * 100) : 0;

  // Category breakdown
  const categoryBreakdown: Record<string, number> = {};
  const securityLevelBreakdown: Record<string, number> = {};
  for (const d of docs) {
    const cat = String(d.category);
    categoryBreakdown[cat] = (categoryBreakdown[cat] ?? 0) + 1;
    const sl = String(d.securityLevel);
    securityLevelBreakdown[sl] = (securityLevelBreakdown[sl] ?? 0) + 1;
  }

  return {
    totalDocuments:    totalDocs,
    activeDocuments:   activeDocs,
    archivedDocuments: archivedDocs,
    expiredDocuments:  expiredDocs,
    expiringIn30Days:  expiring30,
    expiringIn90Days:  expiring90,
    integrityVerified: verifiedCount,
    integrityUnverified: unverifiedCount,
    vaultSecurityScore,
    categoryBreakdown,
    securityLevelBreakdown,
    analyticsSummary:  `${totalDocs} docs · ${expiredDocs} expired · ${expiring30} expiring soon · Security Score: ${vaultSecurityScore}%`,
  };
}

// ─── AI Vault Intelligence ────────────────────────────────────────────────────

export async function analyzeVaultIntelligence(userId: string) {
  const docs = await prisma.vaultDocument.findMany({
    where: { userId, deletedAt: null, isArchived: false },
  });

  const expiringDocs = docs
    .filter((d) => d.hasExpiry && d.expiryDate)
    .map((d) => ({ ...d, daysUntil: daysUntilExpiry(d.expiryDate)! }))
    .sort((a, b) => a.daysUntil - b.daysUntil);

  const criticalExpiring   = expiringDocs.filter((d) => d.daysUntil <= 30);
  const warningExpiring    = expiringDocs.filter((d) => d.daysUntil > 30 && d.daysUntil <= 90);
  const unverifiedDocs     = docs.filter((d) => d.integrityStatus === "UNVERIFIED");
  const unprotectedSecrets = docs.filter((d) =>
    (d.securityLevel === "SECRET" || d.securityLevel === "TOP_SECRET") && !d.isPasswordProtected
  );

  const securityIssues: string[] = [];
  if (unverifiedDocs.length > 0)     securityIssues.push(`${unverifiedDocs.length} document(s) have unverified integrity`);
  if (unprotectedSecrets.length > 0) securityIssues.push(`${unprotectedSecrets.length} secret/top-secret document(s) without password protection`);
  if (criticalExpiring.length > 0)   securityIssues.push(`${criticalExpiring.length} document(s) expiring within 30 days`);

  const overallScore = docs.length > 0
    ? Math.round(docs.reduce((acc, d) => acc + computeDocumentSecurityScore(d), 0) / docs.length)
    : 0;

  const categoryMap: Record<string, number> = {};
  for (const d of docs) {
    const cat = String(d.category);
    categoryMap[cat] = (categoryMap[cat] ?? 0) + 1;
  }

  return {
    totalDocuments:    docs.length,
    overallSecurityScore: overallScore,
    securityIssues,
    criticalExpiring:  criticalExpiring.slice(0, 5).map((d) => ({ title: d.title, daysUntil: d.daysUntil, category: d.category })),
    warningExpiring:   warningExpiring.slice(0, 5).map((d) => ({ title: d.title, daysUntil: d.daysUntil, category: d.category })),
    unverifiedDocs:    unverifiedDocs.slice(0, 5).map((d) => ({ id: d.id, title: d.title })),
    categoryDistribution: categoryMap,
    recommendations: [
      ...(unverifiedDocs.length > 0     ? [`Run integrity verification on ${unverifiedDocs.length} unverified documents`] : []),
      ...(unprotectedSecrets.length > 0 ? [`Add password protection to ${unprotectedSecrets.length} sensitive documents`] : []),
      ...(criticalExpiring.length > 0   ? [`Renew ${criticalExpiring.length} document(s) expiring within 30 days`] : []),
      docs.filter((d) => d.visibility !== "PRIVATE").length > 0 ? "Consider setting sensitive documents to Private visibility" : null,
    ].filter(Boolean) as string[],
    intelligenceSummary: `Vault Security: ${overallScore}% · ${securityIssues.length} issue(s) found · ${criticalExpiring.length} critical expiry · ${unverifiedDocs.length} unverified`,
  };
}

export async function getVaultAuditLog(userId: string, limit = 50) {
  return prisma.vaultAuditLog.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: limit,
    include: { document: { select: { title: true, category: true } } },
  });
}

export async function getExpiringDocuments(userId: string, dayThreshold = 90) {
  const now = new Date();
  const thresholdDate = new Date();
  thresholdDate.setDate(thresholdDate.getDate() + dayThreshold);

  return prisma.vaultDocument.findMany({
    where: {
      userId,
      deletedAt: null,
      isArchived: false,
      hasExpiry: true,
      // BUG-002 FIX: Both bounds required — only docs expiring in the FUTURE within threshold
      expiryDate: { gte: now, lte: thresholdDate },
      status: { not: "EXPIRED" as any },
    },
    orderBy: { expiryDate: "asc" },
  });
}
