import { prisma } from "@/lib/prisma";

export type DashboardMetricKey =
  "degrees" | "certificates" | "research" | "projects" | "skills" | "achievements";

export async function getDashboardData(userId: string) {
  const [profile, user] = await Promise.all([
    prisma.ownerProfile.findUnique({
      where: { userId },
      select: { handle: true, isPublic: true, headline: true },
    }),
    prisma.user.findUnique({
      where: { id: userId },
      select: { image: true },
    }),
  ]);

  return {
    profile: profile ? { ...profile, image: user?.image || undefined } : null,
    metrics: [
      { key: "degrees", value: 0, detail: "Academic records will appear here" },
      { key: "certificates", value: 0, detail: "No certificates stored yet" },
      { key: "research", value: 0, detail: "No research records yet" },
      { key: "projects", value: 0, detail: "No projects documented yet" },
      { key: "skills", value: 0, detail: "No skills mapped yet" },
      { key: "achievements", value: 0, detail: "No achievements recorded yet" },
    ] as { key: DashboardMetricKey; value: number; detail: string }[],
    storage: { usedBytes: 0, limitBytes: 0 },
    activities: [],
    uploads: [],
    shares: [],
    pinnedItems: [],
  };
}
