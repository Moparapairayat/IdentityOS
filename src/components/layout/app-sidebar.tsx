"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight, PanelLeftClose } from "lucide-react";
import { usePathname } from "next/navigation";

import { IdentityOSLogo } from "@/components/brand/identityos-logo";
import { Button } from "@/components/ui/button";
import { navigationGroups } from "@/constants/navigation";
import { useAdminShell } from "@/hooks/use-admin-shell";
import { cn } from "@/lib/utils";

export function AppSidebar() {
  const pathname = usePathname();
  const {
    isSidebarCollapsed,
    setSidebarCollapsed,
    isMobileNavigationOpen,
    setMobileNavigationOpen,
  } = useAdminShell();
  const navigation = (
    <nav
      className="mt-7 flex-1 space-y-5 overflow-y-auto"
      aria-label="Primary navigation"
    >
      {navigationGroups.map((group) => (
        <div key={group.label}>
          <p
            className={cn(
              "text-muted-foreground px-3 text-[10px] font-medium tracking-[0.14em] uppercase",
              isSidebarCollapsed && "sr-only",
            )}
          >
            {group.label}
          </p>
          <div className="mt-1.5 space-y-0.5">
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
                    "group text-muted-foreground hover:bg-emerald-500/10 hover:text-emerald-700 dark:hover:text-emerald-400 focus-visible:ring-ring flex h-10 items-center gap-3 rounded-2xl px-3.5 text-xs font-semibold transition-all focus-visible:ring-2 focus-visible:outline-none",
                    isActive && "bg-emerald-700 text-white dark:bg-emerald-800 dark:text-white font-bold shadow-md hover:bg-emerald-700 hover:text-white",
                    isSidebarCollapsed && "justify-center px-0 rounded-xl",
                  )}
                >
                  <Icon className={cn("size-4 shrink-0", isActive && "text-white")} aria-hidden="true" />
                  <span className={cn("truncate", isSidebarCollapsed && "sr-only")}>
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      ))}

      {/* Donezo-style Bottom Dark Promo Box */}
      {!isSidebarCollapsed && (
        <div className="mt-auto pt-4">
          <div className="rounded-3xl bg-slate-950 text-white p-4 space-y-3 border border-emerald-900/50 shadow-lg relative overflow-hidden">
            <div className="absolute -right-6 -top-6 size-20 rounded-full bg-emerald-500/20 blur-xl pointer-events-none" />
            <div className="flex size-8 items-center justify-center rounded-xl bg-emerald-700 text-white font-bold text-xs">
              🔒
            </div>
            <div>
              <span className="font-bold text-xs text-white block">IdentityOS Vault</span>
              <span className="text-[10px] text-emerald-300/80 block">Zero-Trust & R2 Active</span>
            </div>
            <Link
              href="/vault"
              className="inline-flex w-full items-center justify-center rounded-full bg-emerald-700 hover:bg-emerald-600 px-3 py-1.5 text-[11px] font-bold text-white transition-colors"
            >
              Open Vault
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
          "bg-background sticky top-0 hidden h-screen shrink-0 flex-col border-r p-3 transition-[width] duration-200 lg:flex",
          isSidebarCollapsed ? "w-[76px]" : "w-64",
        )}
      >
        <div
          className={cn(
            "flex items-center",
            isSidebarCollapsed ? "justify-center" : "justify-between px-2",
          )}
        >
          <IdentityOSLogo />
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "size-8",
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
          "bg-background fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r p-3 shadow-2xl transition-transform lg:hidden",
          isMobileNavigationOpen ? "translate-x-0" : "-translate-x-full",
        )}
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between px-2">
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
