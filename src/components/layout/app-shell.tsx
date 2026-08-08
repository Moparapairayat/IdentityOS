import type { ReactNode } from "react";

import { AppHeader } from "@/components/layout/app-header";
import { CommandPalette } from "@/components/layout/command-palette";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { AiCopilotDock } from "@/components/layout/ai-copilot-dock";

export function AppShell({
  children,
  user,
}: {
  children: ReactNode;
  user: { name: string; email: string; image?: string | null; handle?: string | null };
}) {
  return (
    <div className="bg-muted/35 min-h-screen lg:flex">
      <AppSidebar user={user} />
      <div className="min-w-0 flex-1">
        <AppHeader user={user} />
        <main className="mx-auto w-full max-w-7xl p-4 sm:p-5">{children}</main>
      </div>
      <CommandPalette />
      <AiCopilotDock userName={user.name} />
    </div>
  );
}
