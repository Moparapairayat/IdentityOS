import type { ReactNode } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { requireOwner } from "@/lib/auth/require-owner";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await requireOwner();
  return <AppShell user={session.user}>{children}</AppShell>;
}
