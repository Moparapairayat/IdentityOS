"use client";

import { Command, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { navigationGroups } from "@/constants/navigation";
import { useAdminShell } from "@/hooks/use-admin-shell";

export function CommandPalette() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const { isCommandPaletteOpen, setCommandPaletteOpen } = useAdminShell();
  const items = useMemo(
    () =>
      navigationGroups
        .flatMap((group) => group.items)
        .filter((item) =>
          `${item.label} ${item.description}`.toLowerCase().includes(query.toLowerCase()),
        ),
    [query],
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
      className="bg-foreground/20 fixed inset-0 z-50 grid place-items-start px-4 pt-[12vh] backdrop-blur-sm"
      role="presentation"
      onMouseDown={() => setCommandPaletteOpen(false)}
    >
      <section
        className="bg-popover w-full max-w-xl overflow-hidden rounded-xl border shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b px-4">
          <Search className="text-muted-foreground size-4" aria-hidden="true" />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search pages and actions..."
            className="placeholder:text-muted-foreground h-14 min-w-0 flex-1 bg-transparent text-sm outline-none"
          />
          <kbd className="bg-muted text-muted-foreground hidden rounded border px-1.5 py-0.5 text-[10px] sm:inline-flex">
            ESC
          </kbd>
        </div>
        <div className="max-h-80 overflow-y-auto p-2">
          {items.length ? (
            items.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => {
                    setCommandPaletteOpen(false);
                    router.push(item.href);
                  }}
                  className="hover:bg-accent focus-visible:ring-ring flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left focus-visible:ring-2 focus-visible:outline-none"
                >
                  <Icon className="text-muted-foreground size-4" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium">{item.label}</span>
                    <span className="text-muted-foreground block truncate text-xs">
                      {item.description}
                    </span>
                  </span>
                </button>
              );
            })
          ) : (
            <p className="text-muted-foreground px-3 py-8 text-center text-sm">
              No matching pages.
            </p>
          )}
        </div>
        <div className="bg-muted/40 text-muted-foreground flex items-center gap-2 border-t px-4 py-2 text-xs">
          <Command className="size-3" aria-hidden="true" /> Navigate your workspace
        </div>
      </section>
    </div>
  );
}
