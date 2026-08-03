import { PrismaClient } from "../../prisma/generated/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function getPrismaClient(): PrismaClient {
  if (globalForPrisma.prisma) {
    const p = globalForPrisma.prisma as any;
    if (p.systemApiKey && p.systemWebhook && p.systemAuditLog && p.knowledgeNode && p.knowledgeEdge && p.shareLink && p.sharePackage && p.resume && p.careerExperience && p.skill && p.professionalProfile && p.project && p.researchPaper) {
      return globalForPrisma.prisma;
    }
  }
  const client = new PrismaClient();
  if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = client;
  }
  return client;
}

export const prisma = getPrismaClient();
