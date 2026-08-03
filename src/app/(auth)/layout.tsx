import type { ReactNode } from "react";

import { ThemeToggle } from "@/components/theme-toggle";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="bg-muted/35 relative grid min-h-screen place-items-center overflow-hidden px-4 py-10">
      <div className="absolute top-5 right-5">
        <ThemeToggle />
      </div>
      <div className="bg-primary/10 absolute -top-24 -left-24 size-96 rounded-full blur-3xl" />
      <div className="relative w-full max-w-md">{children}</div>
      <p className="text-muted-foreground absolute bottom-6 text-center text-xs">
        IdentityOS · One Identity. Unlimited Trust.
      </p>
    </main>
  );
}
