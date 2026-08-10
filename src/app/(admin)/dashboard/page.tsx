import crypto from "crypto";
import { DashboardPage } from "@/features/dashboard/components/dashboard-page";
import { requireOwner } from "@/lib/auth/require-owner";
import { prisma } from "@/lib/prisma";

export default async function Page() {
  const session = await requireOwner();
  const userId = session.user.id;

  const [user, latestAcademic, academicCount, certCount, paperCount, projCount, skillCount] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId },
      select: {
        name: true,
        email: true,
        image: true,
        ownerProfile: {
          select: { handle: true, headline: true, location: true, phone: true, bio: true, github: true, linkedIn: true },
        },
      },
    }),
    prisma.academicRecord.findFirst({
      where: { userId, deletedAt: null },
      select: { program: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.academicRecord.count({ where: { userId, deletedAt: null } }),
    prisma.professionalCertificate.count({ where: { userId, deletedAt: null } }),
    prisma.researchPaper.count({ where: { userId, deletedAt: null } }),
    prisma.project.count({ where: { userId, deletedAt: null } }),
    prisma.skill.count({ where: { userId, deletedAt: null } }),
  ]);

  const rawHandle = user?.ownerProfile?.handle || session.user.email?.split("@")[0] || "identity";
  const handle = rawHandle.startsWith("@") ? rawHandle : `@${rawHandle}`;

  const verifiedRecordsCount = academicCount + certCount + paperCount + projCount + skillCount;
  const tokenHash = crypto.createHash("sha256").update(`${userId}:${rawHandle}`).digest("hex").substring(0, 11).toUpperCase();
  const verificationToken = `IDV-${tokenHash}`;

  const baseScore = 70;
  const bonus = Math.min(28, verifiedRecordsCount * 3 + (user?.ownerProfile?.github ? 5 : 0) + (user?.ownerProfile?.linkedIn ? 5 : 0));
  const trustIndex = Math.min(99, baseScore + bonus);

  const initialAcademicDegree = user?.ownerProfile?.headline || latestAcademic?.program || "Verified Identity";

  let dob = "12 AUG 2000";
  let bloodGroup = "O+";
  if (user?.ownerProfile?.bio && user.ownerProfile.bio.startsWith("{")) {
    try {
      const parsed = JSON.parse(user.ownerProfile.bio);
      if (parsed.dob) dob = parsed.dob;
      if (parsed.bloodGroup) bloodGroup = parsed.bloodGroup;
    } catch (e) {
      // fallback
    }
  }

  return (
    <DashboardPage
      userId={session.user.id}
      name={user?.name || session.user.name}
      avatarUrl={user?.image || session.user.image}
      handle={handle}
      headline={user?.ownerProfile?.headline || undefined}
      location={user?.ownerProfile?.location || undefined}
      email={user?.email || session.user.email || undefined}
      phone={user?.ownerProfile?.phone || undefined}
      dateOfBirth={dob}
      bloodGroup={bloodGroup}
      academicDegree={initialAcademicDegree}
      verificationToken={verificationToken}
      trustIndex={trustIndex}
      verifiedCount={Math.max(1, verifiedRecordsCount)}
      githubUrl={user?.ownerProfile?.github || undefined}
      linkedInUrl={user?.ownerProfile?.linkedIn || undefined}
    />
  );
}

