import type { ReactNode } from "react";
import { ThemeToggle } from "@/components/theme-toggle";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#f5f5f7] dark:bg-[#0e0e11] px-4 py-8 sm:px-6 sm:py-12 antialiased select-none text-slate-900 dark:text-white transition-colors duration-300">
      {/* Ultra Clean Soft Studio Lighting Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,1)_0%,rgba(245,245,247,0)_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05)_0%,rgba(14,14,17,0)_70%)]" />

      {/* Top Bar Theme Toggle */}
      <div className="absolute top-3 right-3 sm:top-6 sm:right-6 z-30">
        <div className="rounded-2xl bg-white/80 dark:bg-white/10 p-1 backdrop-blur-xl border border-slate-200/80 dark:border-white/15 shadow-sm transition-colors">
          <ThemeToggle />
        </div>
      </div>

      {/* Main Content Container with Floating Elevation */}
      <div className="relative w-full max-w-4xl z-10 my-auto">{children}</div>
    </main>
  );
}
