import type { Metadata } from "next";
import { PassportManagementDashboard } from "@/features/identity/components/passport-management-dashboard";
import { requireOwner } from "@/lib/auth/require-owner";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Passport Studio | IdentityOS",
  description: "Manage, customize, verify, and export your official 256-Bit encrypted Academic Digital Passport Card.",
};

export default async function PassportPage() {
  const session = await requireOwner();
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      name: true,
      email: true,
      image: true,
      ownerProfile: {
        select: { handle: true, location: true, phone: true, github: true, linkedIn: true },
      },
    },
  });

  const rawHandle = user?.ownerProfile?.handle || session.user.email?.split("@")[0] || "identity";
  const handle = rawHandle.startsWith("@") ? rawHandle : `@${rawHandle}`;

  return (
    <PassportManagementDashboard
      initialName={user?.name || session.user.name || "MOPARA PAIR AYAT"}
      initialEmail={user?.email || session.user.email || "moparapairayat@gmail.com"}
      initialPhone={user?.ownerProfile?.phone || "+880 1700-000000"}
      initialAvatarUrl={user?.image || session.user.image || undefined}
      initialHandle={handle}
      initialLocation={user?.ownerProfile?.location || "BANGLADESH (GLOBAL)"}
      initialGithubUrl={user?.ownerProfile?.github || ""}
      initialLinkedInUrl={user?.ownerProfile?.linkedIn || ""}
    />
  );
}
