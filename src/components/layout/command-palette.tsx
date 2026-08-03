"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Command,
  Search,
  Plus,
  Sparkles,
  FileBadge2,
  BookOpenCheck,
  FolderKanban,
  Share2,
  FileText,
  Bot,
  Layers,
} from "lucide-react";

import { navigationGroups } from "@/constants/navigation";
import { useAdminShell } from "@/hooks/use-admin-shell";

const quickActionsList = [
  { label: "Upload Certificate", href: "/certificates", icon: FileBadge2, desc: "Add professional credential or license" },
  { label: "Add Research Paper", href: "/research", icon: BookOpenCheck, desc: "Catalog publication or preprint" },
  { label: "Create Engineering Project", href: "/projects", icon: FolderKanban, desc: "Document code repository or project" },
  { label: "Generate Secure Share Link", href: "/share", icon: Share2, desc: "Create permissioned access portal" },
  { label: "Build Resume / CV", href: "/resume", icon: FileText, desc: "Compile professional ATS resume" },
  { label: "Open System Assistant", href: "/analytics", icon: Bot, desc: "Run workspace query" },
];

export function CommandPalette() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const { isCommandPaletteOpen, setCommandPaletteOpen } = useAdminShell();

  const navItems = useMemo(
    () =>
      navigationGroups
        .flatMap((group) => group.items)
        .filter((item) =>
          `${item.label} ${item.description}`.toLowerCase().includes(query.toLowerCase())
        ),
    [query]
  );

  const matchedQuickActions = useMemo(
    () =>
      quickActionsList.filter((action) =>
        `${action.label} ${action.desc}`.toLowerCase().includes(query.toLowerCase())
      ),
    [query]
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandPaletteOpen(true);
      }
      if (event.key === "Escape") setCommandPaletteOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setCommandPaletteOpen]);

  if (!isCommandPaletteOpen) return null;

  return (
    <div
      className="bg-foreground/20 fixed inset-0 z-50 grid place-items-start px-4 pt-[10vh] backdrop-blur-md transition-all"
      role="presentation"
      onMouseDown={() => setCommandPaletteOpen(false)}
    >
      <section
        className="bg-popover w-full max-w-2xl overflow-hidden rounded-2xl border border-border shadow-2xl space-y-0"
        role="dialog"
        aria-modal="true"
        aria-label="Universal Command Palette"
        onMouseDown={(event) => event.stopPropagation()}
      >
        {/* Search Header */}
        <div className="flex items-center gap-3 border-b border-border/80 px-4 bg-card">
          <Search className="text-primary size-5" aria-hidden="true" />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search all modules, jump to page, or run quick actions (Cmd + K)..."
            className="placeholder:text-muted-foreground h-14 min-w-0 flex-1 bg-transparent text-sm font-medium outline-none"
          />
          <kbd className="bg-muted text-muted-foreground hidden rounded-lg border px-2 py-1 text-[10px] font-mono sm:inline-flex">
            ESC
          </kbd>
        </div>

        <div className="max-h-[420px] overflow-y-auto p-3 space-y-4">
          {/* Quick Actions */}
          {matchedQuickActions.length > 0 && (
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-muted-foreground px-2">Quick Actions</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                {matchedQuickActions.map((action) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={action.label}
                      type="button"
                      onClick={() => {
                        setCommandPaletteOpen(false);
                        router.push(action.href as any);
                      }}
                      className="flex items-center gap-3 rounded-xl border border-border/60 bg-muted/20 p-2.5 text-left transition-all hover:bg-primary/10 hover:border-primary/40 group"
                    >
                      <div className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                        <Icon className="size-3.5" />
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-foreground">{action.label}</span>
                        <span className="text-[10px] text-muted-foreground line-clamp-1">{action.desc}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Module Navigation */}
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-muted-foreground px-2">Identity Modules & Pages</span>
            {navItems.length ? (
              navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => {
                      setCommandPaletteOpen(false);
                      router.push(item.href);
                    }}
                    className="hover:bg-accent focus-visible:ring-ring flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition-all focus-visible:ring-2"
                  >
                    <Icon className="text-muted-foreground size-4 shrink-0" aria-hidden="true" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-semibold">{item.label}</span>
                      <span className="text-muted-foreground block truncate text-[11px]">
                        {item.description}
                      </span>
                    </span>
                  </button>
                );
              })
            ) : (
              <p className="text-muted-foreground px-3 py-6 text-center text-xs">
                No matching navigation pages or quick actions found.
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-muted/40 text-muted-foreground flex items-center justify-between border-t border-border/80 px-4 py-2 text-xs font-mono">
          <span className="flex items-center gap-1.5 text-foreground font-semibold">
            <Command className="size-3.5 text-emerald-600 dark:text-emerald-400" /> IdentityOS Command Palette
          </span>
          <span>Press ESC to exit</span>
        </div>
      </section>
    </div>
  );
}
