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
    handle?: string | null;
  };
};

export function AppHeader({ user }: AppHeaderProps) {
  const router = useRouter();
  const { setCommandPaletteOpen, setMobileNavigationOpen } = useAdminShell();
  const [copiedHandle, setCopiedHandle] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [notifCount, setNotifCount] = useState(0);
  const [domainHost, setDomainHost] = useState("localhost:3000");

  const fetchNotifications = async () => {
    try {
      const res = await fetch("/api/system/notifications/stream");
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          setNotifications(data.notifications || []);
          setNotifCount(data.unreadCount || 0);
        }
      }
    } catch (err) {
      // silent fallback
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      setDomainHost(window.location.host);
    }
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 12000);
    return () => clearInterval(interval);
  }, []);

  const rawHandle = user.handle || (user.name ? user.name.toLowerCase().replace(/\s+/g, "") : "user");
  const displayHandle = rawHandle.replace(/^@+/, "");

  const signOut = async () => {
    await fetch("/api/auth/sign-out", { method: "POST" }).catch(() => null);
    await authClient.signOut();
    router.replace("/sign-in");
    router.refresh();
  };

  const markAllRead = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const { markAllNotificationsAsReadAction } = await import("@/features/system/actions/system-actions");
      await markAllNotificationsAsReadAction();
      setNotifCount(0);
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch (err) {
      setNotifCount(0);
    }
  };

  const copyProfileLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`${window.location.origin}/${displayHandle}`);
    setCopiedHandle(true);
    setTimeout(() => setCopiedHandle(false), 2000);
  };

  const formatTimeAgo = (dateStr: string) => {
    const diff = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
    if (diff < 60) return "Just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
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
      <div className="flex items-center gap-2 sm:gap-2.5">
        {/* Smart Universal Search Bar Button */}
        <button
          type="button"
          onClick={() => setCommandPaletteOpen(true)}
          className="group relative bg-card hover:bg-emerald-500/5 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 hidden h-9.5 w-60 sm:w-68 items-center gap-2.5 rounded-full border border-border/80 hover:border-emerald-500/40 px-3.5 text-left text-xs font-medium transition-all shadow-xs sm:flex cursor-pointer"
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
              className="relative flex size-9.5 items-center justify-center rounded-full border border-border/80 bg-card hover:bg-emerald-500/10 hover:border-emerald-500/40 text-foreground transition-all cursor-pointer shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              aria-label="Open notifications"
            >
              <Bell className="size-4" />
              {notifCount > 0 && (
                <span className="absolute top-2 right-2 size-2 rounded-full bg-emerald-500 ring-2 ring-background animate-pulse" />
              )}
            </button>
          }
        >

          <div className="p-3.5 w-80 max-w-[calc(100vw-2rem)] space-y-3">
            <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
              <div className="flex items-center gap-2">
                <p className="text-xs font-extrabold text-foreground">Notifications</p>
                {notifCount > 0 && (
                  <span className="text-[10px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    {notifCount} New
                  </span>
                )}
              </div>
              {notifCount > 0 && (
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
            <div className="space-y-2 max-h-72 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="py-6 text-center text-xs text-muted-foreground">
                  No notifications yet.
                </div>
              ) : (
                notifications.map((notif) => (
                  <div
                    key={notif.id}
                    onClick={() => {
                      if (notif.linkUrl) router.push(notif.linkUrl);
                    }}
                    className={`p-2.5 rounded-xl border transition-all text-left cursor-pointer flex items-start gap-2.5 ${
                      !notif.isRead
                        ? "bg-emerald-500/10 dark:bg-emerald-950/40 border-emerald-500/20 hover:bg-emerald-500/15"
                        : "bg-card border-border/60 hover:bg-muted/50"
                    }`}
                  >
                    {notif.category === "SECURITY" ? (
                      <ShieldCheck className="size-4 text-amber-500 shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle2 className="size-4 text-emerald-500 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-0.5 text-left flex-1 min-w-0">
                      <p className="text-xs font-bold text-foreground leading-snug truncate">
                        {notif.title}
                      </p>
                      <p className="text-[11px] text-muted-foreground line-clamp-2">
                        {notif.message}
                      </p>
                      <span className="text-[9px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold block pt-0.5">
                        {formatTimeAgo(notif.createdAt)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </DropdownMenu>

        <ThemeToggle />

        {/* Compact Circular User Profile Trigger */}
        <DropdownMenu
          trigger={
            <button
              type="button"
              className="group relative flex size-9.5 items-center justify-center rounded-full border border-border/80 bg-card hover:bg-emerald-500/10 hover:border-emerald-500/40 transition-all shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              aria-label="Open profile menu"
            >
              <div className="relative">
                <Avatar src={user.image} alt={user.name} className="size-7.5 border border-emerald-500/40 shadow-xs" />
                <span className="absolute -bottom-0.5 -right-0.5 flex size-3.5 items-center justify-center rounded-full bg-amber-500 text-[8px] text-black font-extrabold ring-1 ring-background shadow-xs">
                  👑
                </span>
              </div>
            </button>
          }
        >
          <div className="w-68 max-w-[calc(100vw-2rem)] p-1.5 space-y-1.5">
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
      </div>
    </header>
  );
}
