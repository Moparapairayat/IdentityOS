import { prisma } from "@/lib/prisma";

export type DashboardMetricKey =
  | "degrees"
  | "certificates"
  | "research"
  | "projects"
  | "skills"
  | "organizations";

export async function getDashboardData(userId: string) {
  const [
    profile,
    user,
    degreesCount,
    certificatesCount,
    researchCount,
    projectsCount,
    skillsCount,
    organizationsCount,
    recentCertificates,
    recentAcademic,
    recentResearch,
  ] = await Promise.all([
    prisma.ownerProfile.findUnique({
      where: { userId },
      select: { handle: true, isPublic: true, headline: true, location: true },
    }),
    prisma.user.findUnique({
      where: { id: userId },
      select: { image: true, name: true, email: true },
    }),
    prisma.academicRecord.count({ where: { userId, deletedAt: null } }),
    prisma.professionalCertificate.count({ where: { userId, deletedAt: null } }),
    prisma.researchPaper.count({ where: { userId, deletedAt: null } }),
    prisma.project.count({ where: { userId, deletedAt: null } }),
    prisma.skill.count({ where: { userId, deletedAt: null } }),
    prisma.organization.count({ where: { userId } }),
    prisma.professionalCertificate.findMany({
      where: { userId, deletedAt: null },
      orderBy: { updatedAt: "desc" },
      take: 3,
      select: { id: true, title: true, updatedAt: true, issuer: true },
    }),
    prisma.academicRecord.findMany({
      where: { userId, deletedAt: null },
      orderBy: { updatedAt: "desc" },
      take: 2,
      select: { id: true, program: true, updatedAt: true, institution: true },
    }),
    prisma.researchPaper.findMany({
      where: { userId, deletedAt: null },
      orderBy: { updatedAt: "desc" },
      take: 2,
      select: { id: true, title: true, updatedAt: true },
    }),
  ]);

  const totalCredentials = degreesCount + certificatesCount + researchCount + projectsCount;

  return {
    profile: profile
      ? { ...profile, image: user?.image || undefined, name: user?.name, email: user?.email }
      : null,
    metrics: [
      { key: "degrees", value: degreesCount, detail: `${degreesCount} academic degree(s)` },
      { key: "certificates", value: certificatesCount, detail: `${certificatesCount} certificate(s) stored` },
      { key: "research", value: researchCount, detail: `${researchCount} research paper(s)` },
      { key: "projects", value: projectsCount, detail: `${projectsCount} project(s) documented` },
      { key: "skills", value: skillsCount, detail: `${skillsCount} skill(s) mapped` },
      { key: "organizations", value: organizationsCount, detail: `${organizationsCount} organization(s) managed` },
    ] as { key: DashboardMetricKey; value: number; detail: string }[],
    totalCredentials,
    recentCertificates,
    recentAcademic,
    recentResearch,
  };
}
