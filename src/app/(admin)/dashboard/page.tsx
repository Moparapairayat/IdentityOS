import { DashboardPage } from "@/features/dashboard/components/dashboard-page";
import { requireOwner } from "@/lib/auth/require-owner";
import { prisma } from "@/lib/prisma";

export default async function Page() {
  const session = await requireOwner();
  const profile = await prisma.ownerProfile.findUnique({
    where: { userId: session.user.id },
    select: { handle: true, headline: true, location: true },
  });

  const handle = profile?.handle || session.user.email?.split("@")[0] || "identity";

  return (
    <DashboardPage
      userId={session.user.id}
      name={session.user.name}
      avatarUrl={session.user.image}
      handle={handle}
      headline={profile?.headline || undefined}
      location={profile?.location || undefined}
    />
  );
}
