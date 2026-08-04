import type { ReactNode } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { requireOwner } from "@/lib/auth/require-owner";
import { prisma } from "@/lib/prisma";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await requireOwner();
  const profile = await prisma.ownerProfile.findUnique({
    where: { userId: session.user.id },
    select: { handle: true },
  });

  const user = {
    ...session.user,
    handle: profile?.handle || session.user.email?.split("@")[0] || "user",
  };

  return <AppShell user={user}>{children}</AppShell>;
}
