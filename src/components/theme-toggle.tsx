"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        type="button"
        className="flex size-9.5 items-center justify-center rounded-full border border-border/80 bg-card hover:bg-emerald-500/10 hover:border-emerald-500/40 text-foreground transition-all shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        aria-label="Toggle theme"
        title="Toggle theme"
      >
        <Sun className="size-4 opacity-50" aria-hidden="true" />
      </button>
    );
  }

  const isDark = resolvedTheme === "dark";

  const handleToggle = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      className="flex size-9.5 items-center justify-center rounded-full border border-border/80 bg-card hover:bg-emerald-500/10 hover:border-emerald-500/40 text-foreground transition-all shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
      onClick={handleToggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
    >
      {isDark ? (
        <Moon className="size-4 text-emerald-400 transition-all duration-200" aria-hidden="true" />
      ) : (
        <Sun className="size-4 text-amber-500 transition-all duration-200" aria-hidden="true" />
      )}
    </button>
  );
}
