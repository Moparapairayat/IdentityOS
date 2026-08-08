"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight, PanelLeftClose, User, ShieldCheck, ExternalLink, Sparkles } from "lucide-react";
import { usePathname } from "next/navigation";

import { IdentityOSLogo } from "@/components/brand/identityos-logo";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { navigationGroups } from "@/constants/navigation";
import { useAdminShell } from "@/hooks/use-admin-shell";
import { cn } from "@/lib/utils";

type AppSidebarProps = {
  user?: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
    handle?: string | null;
  };
};

export function AppSidebar({ user }: AppSidebarProps) {
  const pathname = usePathname();
  const {
    isSidebarCollapsed,
    setSidebarCollapsed,
    isMobileNavigationOpen,
    setMobileNavigationOpen,
  } = useAdminShell();

  const userName = user?.name || "Sovereign Owner";
  const userHandle = user?.handle
    ? (user.handle.startsWith("@") ? user.handle : `@${user.handle}`)
    : "@identity";
  const userInitials = userName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  const navigation = (
    <nav
      className="mt-6 flex-1 flex flex-col justify-between overflow-y-auto"
      aria-label="Primary navigation"
    >
      <div className="space-y-6">
        {navigationGroups.map((group) => (
          <div key={group.label}>
            <p
              className={cn(
                "text-muted-foreground/70 px-3.5 text-[10px] font-bold tracking-widest uppercase",
                isSidebarCollapsed && "sr-only",
              )}
            >
              {group.label}
            </p>
            <div className="mt-2 space-y-1">
              {group.items.map((item) => {
                const isActive =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileNavigationOpen(false)}
                    title={isSidebarCollapsed ? item.label : undefined}
                    className={cn(
                      "relative group flex h-11 items-center gap-3.5 rounded-2xl px-3.5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isActive
                        ? "text-foreground font-bold bg-muted/40"
                        : "text-muted-foreground hover:bg-muted/30 hover:text-foreground",
                      isSidebarCollapsed && "justify-center px-0 rounded-xl",
                    )}
                  >
                    {/* Donezo-style Vertical Green Bar Indicator for Active Link */}
                    {isActive && (
                      <span
                        className={cn(
                          "absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-6 rounded-r-full bg-emerald-500 dark:bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.5)]",
                          isSidebarCollapsed && "-left-1",
                        )}
                      />
                    )}
                    <Icon
                      className={cn(
                        "size-5 shrink-0 transition-colors",
                        isActive
                          ? "text-emerald-600 dark:text-emerald-400 font-bold"
                          : "text-muted-foreground/80 group-hover:text-foreground",
                      )}
                      aria-hidden="true"
                    />
                    <span
                      className={cn("truncate text-sm tracking-tight", isSidebarCollapsed && "sr-only")}
                    >
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Sovereign Profile Card */}
      {!isSidebarCollapsed && (
        <div className="mt-6 pt-4">
          <div className="rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-950 text-white p-4 space-y-3 border border-emerald-700/50 shadow-xl relative overflow-hidden">
            {/* Wavy Green Ribbon Background Graphic */}
            <svg
              viewBox="0 0 200 120"
              className="absolute inset-0 size-full object-cover opacity-50 pointer-events-none"
              preserveAspectRatio="none"
            >
              {[...Array(14)].map((_, i) => (
                <path
                  key={i}
                  d={`M -30 ${30 + i * 5} C 40 ${-10 + i * 2}, 110 ${100 + i * 3}, 230 ${10 + i * 6}`}
                  fill="none"
                  stroke={`rgba(255, 255, 255, ${0.08 + (i % 6) * 0.04})`}
                  strokeWidth={1.5 + i * 0.25}
                />
              ))}
            </svg>

            {/* Profile Avatar & Verified Badge */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="relative">
                <Avatar
                  src={user?.image}
                  alt={userName}
                  className="size-10 border-2 border-emerald-400/40 shadow-sm font-extrabold text-xs"
                />
                <div className="absolute -bottom-0.5 -right-0.5 rounded-full bg-emerald-500 p-0.5 text-white ring-2 ring-emerald-950">
                  <ShieldCheck className="size-3" />
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-800/80 px-2.5 py-1 text-[10px] font-bold text-emerald-200 border border-emerald-600/40">
                <Sparkles className="size-2.5 text-emerald-300" /> Sovereign ID
              </span>
            </div>

            <div className="relative z-10 space-y-0.5">
              <span className="font-extrabold text-sm text-white block truncate leading-snug">
                {userName}
              </span>
              <span className="text-[11px] font-medium text-emerald-200/90 block truncate">
                {userHandle}
              </span>
            </div>

            <Link
              href="/profile"
              onClick={() => setMobileNavigationOpen(false)}
              className="relative z-10 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 px-4 py-2.5 text-xs font-bold text-white transition-all shadow-md active:scale-95 border border-emerald-400/30"
            >
              <User className="size-3.5" /> View Profile
            </Link>
          </div>
        </div>
      )}
    </nav>
  );

  return (
    <>
      <aside
        className={cn(
          "bg-background sticky top-0 hidden h-screen shrink-0 flex-col border-r border-border/80 p-4 transition-[width] duration-200 lg:flex",
          isSidebarCollapsed ? "w-[76px]" : "w-64",
        )}
      >
        <div
          className={cn(
            "flex items-center",
            isSidebarCollapsed ? "justify-center" : "justify-between px-1",
          )}
        >
          <IdentityOSLogo />
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "size-8 text-muted-foreground hover:text-foreground",
              isSidebarCollapsed &&
                "bg-background absolute top-5 -right-4 z-10 rounded-full border shadow-sm",
            )}
            aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => setSidebarCollapsed(!isSidebarCollapsed)}
          >
            {isSidebarCollapsed ? (
              <ChevronRight className="size-4" />
            ) : (
              <ChevronLeft className="size-4" />
            )}
          </Button>
        </div>
        {navigation}
      </aside>
      <div
        className={cn(
          "bg-foreground/20 fixed inset-0 z-40 backdrop-blur-sm transition-opacity lg:hidden",
          isMobileNavigationOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={() => setMobileNavigationOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={cn(
          "bg-background fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r p-4 shadow-2xl transition-transform lg:hidden",
          isMobileNavigationOpen ? "translate-x-0" : "-translate-x-full",
        )}
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between px-1">
          <IdentityOSLogo />
          <Button
            variant="ghost"
            size="icon"
            className="size-8"
            aria-label="Close navigation"
            onClick={() => setMobileNavigationOpen(false)}
          >
            <PanelLeftClose className="size-4" />
          </Button>
        </div>
        {navigation}
      </aside>
    </>
  );
}
