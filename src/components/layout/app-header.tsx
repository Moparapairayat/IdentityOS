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
          className="bg-muted/30 text-muted-foreground hover:bg-muted hidden h-9 w-56 items-center gap-2 rounded-lg border px-3 text-left text-sm transition-colors sm:flex"
        >
          <Search className="size-4" aria-hidden="true" />
          <span className="flex-1">Search</span>
          <kbd className="bg-background rounded border px-1.5 py-0.5 text-[10px]">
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
          <summary className="list-none">
            <Button variant="ghost" size="icon" aria-label="Open notifications">
              <Bell className="size-4" />
            </Button>
          </summary>
          <div className="bg-popover absolute right-0 mt-2 w-80 rounded-xl border p-4 shadow-xl">
            <p className="text-sm font-semibold">Notifications</p>
            <p className="text-muted-foreground py-8 text-center text-sm">
              You are all caught up.
            </p>
          </div>
        </details>
        <ThemeToggle />
        <details className="relative">
          <summary className="list-none">
            <Button
              variant="ghost"
              className="h-9 gap-2 px-1.5"
              aria-label="Open profile menu"
            >
              <Avatar src={user.image} alt={user.name} className="size-7" />
              <span className="hidden max-w-28 truncate text-sm sm:inline">
                {user.name}
              </span>
            </Button>
          </summary>
          <div className="bg-popover absolute right-0 mt-2 w-56 rounded-xl border p-1 shadow-xl">
            <div className="border-b px-3 py-2">
              <p className="truncate text-sm font-medium">{user.name}</p>
              <p className="text-muted-foreground truncate text-xs">{user.email}</p>
            </div>
            <button
              type="button"
              onClick={() => router.push("/profile")}
              className="hover:bg-accent mt-1 flex w-full rounded-lg px-3 py-2 text-left text-sm"
            >
              Profile
            </button>
            <button
              type="button"
              onClick={signOut}
              className="text-destructive hover:bg-destructive/10 flex w-full rounded-lg px-3 py-2 text-left text-sm"
            >
              Sign out
            </button>
          </div>
        </details>
        <Button
          size="sm"
          className="hidden sm:inline-flex"
          onClick={() => setCommandPaletteOpen(true)}
        >
          <Plus className="size-4" aria-hidden="true" /> Quick action
        </Button>
      </div>
    </header>
  );
}
