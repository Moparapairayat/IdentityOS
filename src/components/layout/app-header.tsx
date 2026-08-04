"use client";

import { useState, useEffect } from "react";
import {
  Bell,
  ChevronDown,
  LogOut,
  Menu,
  Plus,
  Search,
  ShieldCheck,
  User,
  Award,
  FileBadge,
  Zap,
  CheckCircle2,
  Copy,
  Check,
} from "lucide-react";
import { useRouter } from "next/navigation";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ThemeToggle } from "@/components/theme-toggle";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { useAdminShell } from "@/hooks/use-admin-shell";
import { authClient } from "@/lib/auth-client";

type AppHeaderProps = {
  user: {
    name: string;
    email: string;
    image?: string | null;
    handle?: string;
  };
};

export function AppHeader({ user }: AppHeaderProps) {
  const router = useRouter();
  const { setCommandPaletteOpen, setMobileNavigationOpen } = useAdminShell();
  const [copiedHandle, setCopiedHandle] = useState(false);
  const [notifCount, setNotifCount] = useState(2);
  const [notifsRead, setNotifsRead] = useState(false);
  const [domainHost, setDomainHost] = useState("localhost:3000");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setDomainHost(window.location.host);
    }
  }, []);

  const rawHandle = user.handle || (user.name ? user.name.toLowerCase().replace(/\s+/g, "") : "user");
  const displayHandle = rawHandle.replace(/^@+/, "");

  const signOut = async () => {
    await authClient.signOut();
    router.replace("/sign-in");
    router.refresh();
  };

  const markAllRead = (e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifCount(0);
    setNotifsRead(true);
  };

  const copyProfileLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`${window.location.origin}/${displayHandle}`);
    setCopiedHandle(true);
    setTimeout(() => setCopiedHandle(false), 2000);
  };


  return (
    <header className="bg-background/90 dark:bg-background/85 sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border/60 px-4 backdrop-blur-2xl sm:px-6 shadow-xs transition-all">
      {/* Left Section: Mobile Menu + Breadcrumbs */}
      <div className="flex min-w-0 items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden rounded-xl hover:bg-emerald-500/10 hover:text-emerald-600"
          aria-label="Open navigation"
          onClick={() => setMobileNavigationOpen(true)}
        >
          <Menu className="size-4" />
        </Button>

        <div className="flex items-center gap-3">
          <Breadcrumbs />
        </div>
      </div>

      {/* Right Section: Search, Notifications, Theme Toggle & User Pill */}
      <div className="flex items-center gap-2">
        {/* Smart Universal Search Bar Button */}
        <button
          type="button"
          onClick={() => setCommandPaletteOpen(true)}
          className="group relative bg-card/90 hover:bg-emerald-500/5 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 hidden h-9.5 w-64 items-center gap-2.5 rounded-full border border-border/80 hover:border-emerald-500/40 px-3.5 text-left text-xs font-medium transition-all shadow-xs sm:flex cursor-pointer"
        >
          <Search className="size-4 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform" aria-hidden="true" />
          <span className="flex-1 truncate">Search identity, skills or ⌘K</span>
          <kbd className="bg-muted text-muted-foreground rounded-md border border-border/80 px-1.5 py-0.5 text-[9px] font-mono font-bold group-hover:border-emerald-500/30">
            ⌘ K
          </kbd>
        </button>

        <Button
          variant="ghost"
          size="icon"
          className="sm:hidden rounded-full hover:bg-emerald-500/10"
          onClick={() => setCommandPaletteOpen(true)}
          aria-label="Search workspace"
        >
          <Search className="size-4" />
        </Button>

        {/* Notifications Dropdown */}
        <DropdownMenu
          trigger={
            <button
              type="button"
              className="relative flex size-9.5 items-center justify-center rounded-full border border-border/60 bg-card/80 hover:bg-emerald-500/10 hover:border-emerald-500/30 text-foreground transition-all cursor-pointer shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              aria-label="Open notifications"
            >
              <Bell className="size-4" />
              {notifCount > 0 && (
                <span className="absolute top-2 right-2 size-2 rounded-full bg-emerald-500 ring-2 ring-background animate-pulse" />
              )}
            </button>
          }
        >

          <div className="p-3.5 w-80 space-y-3">
            <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
              <div className="flex items-center gap-2">
                <p className="text-xs font-extrabold text-foreground">Notifications</p>
                {notifCount > 0 && (
                  <span className="text-[10px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    {notifCount} New
                  </span>
                )}
              </div>
              {!notifsRead && (
                <button
                  type="button"
                  onClick={markAllRead}
                  className="text-[10px] font-semibold text-muted-foreground hover:text-emerald-500 transition-colors cursor-pointer"
                >
                  Mark all read
                </button>
              )}
            </div>

            {/* Notification Items */}
            <div className="space-y-2">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 dark:bg-emerald-950/40 border border-emerald-500/20 flex items-start gap-2.5">
                <ShieldCheck className="size-4 text-emerald-500 shrink-0 mt-0.5" />
                <div className="space-y-0.5 text-left">
                  <p className="text-xs font-bold text-foreground leading-snug">Profile Strength at 90%</p>
                  <p className="text-[11px] text-muted-foreground">Add social links to achieve 100% Verified Status.</p>
                  <span className="text-[9px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold block pt-0.5">Just now</span>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-card border border-border/60 flex items-start gap-2.5">
                <CheckCircle2 className="size-4 text-teal-500 shrink-0 mt-0.5" />
                <div className="space-y-0.5 text-left">
                  <p className="text-xs font-bold text-foreground leading-snug">Academic Ledger Synced</p>
                  <p className="text-[11px] text-muted-foreground">Degree credentials confirmed on IdentityOS node.</p>
                  <span className="text-[9px] font-mono text-muted-foreground block pt-0.5">2 hours ago</span>
                </div>
              </div>
            </div>
          </div>
        </DropdownMenu>

        <ThemeToggle />

        {/* Humanized Premium User Profile Dropdown Pill */}
        <DropdownMenu
          trigger={
            <button
              type="button"
              className="group flex items-center gap-2.5 h-9.5 pl-1.5 pr-3 rounded-full border border-border/80 bg-card hover:bg-emerald-500/10 hover:border-emerald-500/40 transition-all shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              aria-label="Open profile menu"
            >
              <div className="relative">
                <Avatar src={user.image} alt={user.name} className="size-7 border border-emerald-500/40 shadow-xs" />
                <span className="absolute -bottom-0.5 -right-0.5 flex size-3 items-center justify-center rounded-full bg-amber-500 text-[7px] text-black font-extrabold ring-1 ring-background">
                  👑
                </span>
              </div>
              <span className="hidden max-w-28 truncate text-xs font-extrabold sm:inline text-foreground group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {user.name}
              </span>
              <ChevronDown className="size-3.5 text-muted-foreground shrink-0 group-hover:rotate-180 transition-transform duration-200" />
            </button>
          }
        >
          <div className="w-68 p-1.5 space-y-1.5">
            {/* Ultra Sleek Profile Header Card */}
            <div className="p-3.5 rounded-2xl bg-slate-900 dark:bg-slate-950 text-white shadow-md border border-emerald-800/40 relative overflow-hidden space-y-3">
              {/* Soft background ambient glow */}
              <div className="absolute -top-10 -right-10 size-32 bg-emerald-500/15 rounded-full blur-xl pointer-events-none" />

              <div className="relative z-10 flex items-center gap-3">
                <Avatar src={user.image} alt={user.name} className="size-11 border-2 border-emerald-400/50 shadow-md shrink-0" />
                <div className="min-w-0 flex-1 text-left space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-xs font-black text-white leading-tight">{user.name}</p>
                    <span className="inline-flex items-center text-[9px] font-extrabold px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      👑 Verified
                    </span>
                  </div>
                  <p className="text-emerald-200/70 truncate text-[11px] font-mono">{user.email}</p>
                </div>
              </div>

              {/* Copy Public Link Pill */}
              <div className="relative z-10 pt-1">
                <button
                  type="button"
                  onClick={copyProfileLink}
                  className="w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-black/40 hover:bg-black/60 text-white border border-emerald-500/30 transition-all cursor-pointer group/btn"
                >
                  <span className="truncate font-mono text-[10px] text-emerald-300 font-semibold">
                    {domainHost}/{displayHandle}
                  </span>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 shrink-0">
                    {copiedHandle ? (
                      <>
                        <Check className="size-3 text-emerald-300" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="size-3 group-hover/btn:scale-110 transition-transform" />
                        <span>Copy</span>
                      </>
                    )}
                  </div>
                </button>
              </div>
            </div>

            {/* Navigation Options */}
            <div className="space-y-0.5 pt-0.5">
              <DropdownMenuItem onClick={() => router.push("/profile")}>
                <div className="flex size-7 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <User className="size-4" />
                </div>
                <span>Profile & Identity Passport</span>
              </DropdownMenuItem>

              <DropdownMenuItem onClick={() => router.push("/academic")}>
                <div className="flex size-7 items-center justify-center rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400">
                  <Award className="size-4" />
                </div>
                <span>Academic Credentials</span>
              </DropdownMenuItem>

              <DropdownMenuItem onClick={() => router.push("/certificates")}>
                <div className="flex size-7 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <FileBadge className="size-4" />
                </div>
                <span>Certificates & Verification</span>
              </DropdownMenuItem>
            </div>

            <div className="my-1 border-t border-border/60" />

            <DropdownMenuItem destructive onClick={signOut}>
              <div className="flex size-7 items-center justify-center rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400">
                <LogOut className="size-4" />
              </div>
              <span>Sign out</span>
            </DropdownMenuItem>
          </div>
        </DropdownMenu>

        {/* Quick Action Gradient Button */}
        <Button
          size="sm"
          className="hidden sm:inline-flex h-9.5 rounded-full px-4 font-extrabold text-xs bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-teal-500 text-white shadow-md shadow-emerald-500/20 hover:shadow-emerald-500/30 border-0 gap-1.5 cursor-pointer active:scale-95 transition-all"
          onClick={() => setCommandPaletteOpen(true)}
        >
          <Zap className="size-3.5" aria-hidden="true" /> Quick action
        </Button>
      </div>
    </header>
  );
}
