"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

const themes = [
  { value: "light", label: "Use light theme", icon: Sun },
  { value: "dark", label: "Use dark theme", icon: Moon },
  { value: "system", label: "Use system theme", icon: Monitor },
] as const;

export function ThemeToggle() {
  const { resolvedTheme, setTheme, theme } = useTheme();
  const currentTheme = theme ?? resolvedTheme ?? "system";
  const currentIndex = themes.findIndex((item) => item.value === currentTheme);
  const nextTheme = themes[(currentIndex + 1) % themes.length];
  const Icon = themes.find((item) => item.value === currentTheme)?.icon ?? Monitor;

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(nextTheme.value)}
      aria-label={nextTheme.label}
      title={nextTheme.label}
    >
      <Icon className="size-4" aria-hidden="true" />
    </Button>
  );
}
