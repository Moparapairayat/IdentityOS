import type { ReactNode } from "react";
import { IdentityOSMark } from "@/components/brand/identityos-mark";
import { ThemeToggle } from "@/components/theme-toggle";

export default function SetupLayout({ children }: { children: ReactNode }) {
  return (
    <main className="bg-background text-foreground min-h-screen flex flex-col p-4">
      {/* Header */}
      <header className="w-full max-w-md mx-auto flex items-center justify-between py-2 shrink-0">
        <div className="flex items-center gap-2">
          <IdentityOSMark className="size-7" />
          <span className="text-sm font-bold text-foreground">IdentityOS</span>
        </div>
        <ThemeToggle />
      </header>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center py-6">
        {children}
      </div>

      {/* Footer */}
      <footer className="text-center py-2 shrink-0">
        <p className="text-[11px] text-muted-foreground">IdentityOS · Open Source</p>
      </footer>
    </main>
  );
}
