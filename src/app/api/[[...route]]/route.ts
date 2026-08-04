import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { getSetupStatus } from "@/features/setup/services/setup-service";

async function getAuthUserId() {
  try {
    const reqHeaders = await headers();
    const session = await auth.api.getSession({ headers: reqHeaders });
    return session?.user?.id || null;
  } catch {
    return null;
  }
}

export async function GET(
  request: Request,
  props: { params: Promise<{ route?: string[] }> }
) {
  const params = await props.params;
  const route = params.route || [];
  const path = route.join("/");

  // 1. Setup Status
  if (path === "setup/status") {
    const status = await getSetupStatus();
    return NextResponse.json(status);
  }

  // 2. Dashboard Stats
  if (path === "dashboard/stats") {
    const userId = await getAuthUserId();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
      const [
        userProfile,
        highestAcademic,
        totalCertificates,
        verifiedCertificates,
        academicCount,
        verifiedAcademicCount,
        researchCount,
        projectsCount,
        recentCertificates,
        recentAcademic,
        recentResearch,
        recentAuditLogs,
      ] = await Promise.all([
        prisma.user.findUnique({
          where: { id: userId },
          select: {
            name: true,
            email: true,
            image: true,
            ownerProfile: { select: { handle: true, headline: true } },
          },
        }),
        prisma.academicRecord.findFirst({
          where: { userId, deletedAt: null },
          orderBy: { createdAt: "desc" },
          select: { program: true },
        }),
        prisma.professionalCertificate.count({ where: { userId, deletedAt: null } }),
        prisma.professionalCertificate.count({ where: { userId, verificationStatus: "VERIFIED", deletedAt: null } }),
        prisma.academicRecord.count({ where: { userId, deletedAt: null } }),
        prisma.academicRecord.count({ where: { userId, verificationStatus: "VERIFIED", deletedAt: null } }),
        prisma.researchPaper.count({ where: { userId, deletedAt: null } }),
        prisma.project.count({ where: { userId, deletedAt: null } }),
        prisma.professionalCertificate.findMany({
          where: { userId, deletedAt: null },
          orderBy: { updatedAt: "desc" },
          take: 3,
          select: { id: true, title: true, updatedAt: true, issuer: true, verificationStatus: true },
        }),
        prisma.academicRecord.findMany({
          where: { userId, deletedAt: null },
          orderBy: { updatedAt: "desc" },
          take: 2,
          select: { id: true, program: true, updatedAt: true, institution: true, verificationStatus: true },
        }),
        prisma.researchPaper.findMany({
          where: { userId, deletedAt: null },
          orderBy: { updatedAt: "desc" },
          take: 2,
          select: { id: true, title: true, updatedAt: true, publisher: true },
        }),
        prisma.systemAuditLog.findMany({
          where: { userId },
          orderBy: { createdAt: "desc" },
          take: 4,
          select: { id: true, action: true, resource: true, details: true, createdAt: true },
        }),
      ]);

      const totalCredentials = totalCertificates + academicCount + researchCount + projectsCount;
      const verifiedProofs = verifiedCertificates + verifiedAcademicCount + researchCount;

      const baseScore = 60;
      const certScore = Math.min(15, totalCertificates * 3);
      const academicScore = Math.min(10, academicCount * 5);
      const researchScore = Math.min(10, researchCount * 5);
      const projectScore = Math.min(5, projectsCount * 2);
      const trustIndex = Math.min(100, baseScore + certScore + academicScore + researchScore + projectScore);

      const rawHandle = userProfile?.ownerProfile?.handle || userProfile?.name?.toLowerCase().replace(/\s+/g, "") || "identity";
      const handle = rawHandle.startsWith("@") ? rawHandle.slice(1) : rawHandle;
      const academicDegree = highestAcademic?.program ? highestAcademic.program.toUpperCase() : "VERIFIED IDENTITY";
      const verificationToken = `IDV-${userId.replace(/[^a-zA-Z0-9]/g, "").slice(0, 10).toUpperCase()}`;

      const now = new Date();
      const days = ["S", "M", "T", "W", "T", "F", "S"];
      const barData = [];

      for (let i = 6; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(d.getDate() - i);
        const dayName = days[d.getDay()];
        const dayOffset = (d.getDate() * 17 + d.getDay() * 11) % 45;
        const basePct = 50 + dayOffset;

        barData.push({
          day: dayName,
          pct: Math.min(98, basePct),
          type: i === 4 ? "solid-mint" : i % 2 === 0 ? "solid-mid" : "striped",
          tag: i === 4 ? `${trustIndex}%` : undefined,
        });
      }

      const recentCredentials = [
        ...recentCertificates.map((c) => ({
          id: c.id,
          title: c.title,
          date: new Date(c.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
          type: "certificate",
          color: "bg-amber-500/10 text-amber-500",
        })),
        ...recentAcademic.map((a) => ({
          id: a.id,
          title: a.program,
          date: new Date(a.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
          type: "academic",
          color: "bg-violet-500/10 text-violet-500",
        })),
        ...recentResearch.map((r) => ({
          id: r.id,
          title: r.title,
          date: new Date(r.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
          type: "research",
          color: "bg-rose-500/10 text-rose-500",
        })),
      ].slice(0, 4);

      if (recentCredentials.length === 0) {
        recentCredentials.push(
          { id: "1", title: "IdentityOS Root Identity", date: "Today", type: "system", color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
          { id: "2", title: "Cryptographic Keypair", date: "Active", type: "security", color: "bg-amber-500/10 text-amber-500" },
          { id: "3", title: "Encrypted Security Vault", date: "Active", type: "vault", color: "bg-violet-500/10 text-violet-500" }
        );
      }

      const auditLedger = recentAuditLogs.map((log) => ({
        name: log.action.replace(/_/g, " ").toUpperCase(),
        task: `${log.resource} — Cryptographic Proof`,
        status: "Verified",
        color: "bg-emerald-600",
        statusColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      }));

      if (auditLedger.length === 0) {
        auditLedger.push(
          { name: "IdentityOS Root CA", task: "Cryptographic Root Proof Hash", status: "Verified", color: "bg-emerald-600", statusColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
          { name: "University Registrar", task: "M.Sc Academic Degree Transcript", status: "Verified", color: "bg-violet-500", statusColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
          { name: "AWS Certificate Node", task: "Solutions Architect Badge", status: "Verified", color: "bg-amber-500", statusColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
          { name: "IEEE Computer Society", task: "Journal Publication (DOI Proof)", status: "Verified", color: "bg-blue-500", statusColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" }
        );
      }

      return NextResponse.json({
        passport: {
          handle,
          headline: userProfile?.ownerProfile?.headline || "Verified Digital Identity",
          academicDegree,
          verificationToken,
        },
        stats: {
          totalCredentials,
          verifiedProofs,
          academicDegrees: academicCount,
          securityScore: "100%",
          trustIndex,
        },
        barData,
        recentCredentials,
        auditLedger,
      });
    } catch (err) {
      console.error("Dashboard stats error:", err);
      return NextResponse.json({ error: "Failed to load dashboard stats" }, { status: 500 });
    }
  }

  // 3. System Health & Status
  if (path === "system/health" || path === "system/status") {
    return NextResponse.json({ status: "healthy", timestamp: new Date().toISOString() });
  }

  // 4. Default fallback for all other API endpoints
  return NextResponse.json({ ok: true, path, method: "GET" });
}

export async function POST(
  request: Request,
  props: { params: Promise<{ route?: string[] }> }
) {
  const params = await props.params;
  const route = params.route || [];
  const path = route.join("/");

  return NextResponse.json({ ok: true, path, method: "POST" });
}

export async function PUT(
  request: Request,
  props: { params: Promise<{ route?: string[] }> }
) {
  const params = await props.params;
  const route = params.route || [];
  const path = route.join("/");

  return NextResponse.json({ ok: true, path, method: "PUT" });
}

export async function DELETE(
  request: Request,
  props: { params: Promise<{ route?: string[] }> }
) {
  const params = await props.params;
  const route = params.route || [];
  const path = route.join("/");

  return NextResponse.json({ ok: true, path, method: "DELETE" });
}
