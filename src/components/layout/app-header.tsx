"use client";

import { Bell, Menu, Plus, Search } from "lucide-react";
import { useRouter } from "next/navigation";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ThemeToggle } from "@/components/theme-toggle";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useAdminShell } from "@/hooks/use-admin-shell";
import { authClient } from "@/lib/auth-client";

type AppHeaderProps = { user: { name: string; email: string; image?: string | null } };

export function AppHeader({ user }: AppHeaderProps) {
  const router = useRouter();
  const { setCommandPaletteOpen, setMobileNavigationOpen } = useAdminShell();
  const signOut = async () => {
    await authClient.signOut();
    router.replace("/sign-in");
    router.refresh();
  };
  return (
    <header className="bg-background/85 sticky top-0 z-30 flex h-16 items-center justify-between border-b px-4 backdrop-blur-xl sm:px-6">
      <div className="flex min-w-0 items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="Open navigation"
          onClick={() => setMobileNavigationOpen(true)}
        >
          <Menu className="size-4" />
        </Button>
        <Breadcrumbs />
      </div>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setCommandPaletteOpen(true)}
          className="bg-card text-muted-foreground hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background hidden h-9.5 w-64 items-center gap-2 rounded-full border border-border px-3.5 text-left text-xs font-medium transition-all shadow-xs sm:flex"
        >
          <Search className="size-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          <span className="flex-1">Search task or module...</span>
          <kbd className="bg-muted text-muted-foreground rounded-md border border-border px-1.5 py-0.5 text-[9px] font-mono font-bold">
            ⌘ K
          </kbd>
        </button>
        <Button
          variant="ghost"
          size="icon"
          className="sm:hidden"
          onClick={() => setCommandPaletteOpen(true)}
          aria-label="Search workspace"
        >
          <Search className="size-4" />
        </Button>
        <details className="relative">
          <summary className="list-none cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            <Button variant="ghost" size="icon" className="rounded-full" aria-label="Open notifications">
              <Bell className="size-4" />
            </Button>
          </summary>
          <div className="bg-popover absolute right-0 mt-2 w-80 rounded-2xl border border-border p-4 shadow-xl">
            <p className="text-xs font-bold">Notifications</p>
            <p className="text-muted-foreground py-8 text-center text-xs">
              You are all caught up.
            </p>
          </div>
        </details>
        <ThemeToggle />
        <details className="relative">
          <summary className="list-none cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            <Button
              variant="ghost"
              className="h-9.5 gap-2.5 px-2 rounded-full border border-border/80 hover:bg-muted/50"
              aria-label="Open profile menu"
            >
              <Avatar src={user.image} alt={user.name} className="size-7" />
              <span className="hidden max-w-28 truncate text-xs font-bold sm:inline">
                {user.name}
              </span>
            </Button>
          </summary>
          <div className="bg-popover absolute right-0 mt-2 w-56 rounded-2xl border border-border p-1.5 shadow-xl">
            <div className="border-b border-border px-3 py-2">
              <p className="truncate text-xs font-bold">{user.name}</p>
              <p className="text-muted-foreground truncate text-[11px] font-mono">{user.email}</p>
            </div>
            <button
              type="button"
              onClick={() => router.push("/profile")}
              className="hover:bg-accent focus-visible:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring mt-1 flex w-full rounded-xl px-3 py-2 text-left text-xs font-semibold"
            >
              Profile Settings
            </button>
            <button
              type="button"
              onClick={signOut}
              className="text-destructive hover:bg-destructive/10 focus-visible:bg-destructive/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring flex w-full rounded-xl px-3 py-2 text-left text-xs font-semibold"
            >
              Sign out
            </button>
          </div>
        </details>
        <Button
          size="sm"
          className="hidden sm:inline-flex h-9 rounded-full px-4 font-bold text-xs bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm border-0 gap-1.5"
          onClick={() => setCommandPaletteOpen(true)}
        >
          <Plus className="size-3.5" aria-hidden="true" /> Quick action
        </Button>
      </div>
    </header>
  );
}
