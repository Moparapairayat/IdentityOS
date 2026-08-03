"use client";

import {
  Activity,
  Download,
  Key,
  Layers,
  ShieldCheck,
  Webhook,
  Zap,
} from "lucide-react";

export type SystemViewType =
  | "health"
  | "automation"
  | "integrations"
  | "apikeys"
  | "webhooks"
  | "audit"
  | "backup"
  | "observability"
  | "enterprise_security";

interface SystemFiltersProps {
  activeView: SystemViewType;
  onViewChange: (view: SystemViewType) => void;
}

export function SystemFilters({
  activeView,
  onViewChange,
}: SystemFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-0.5 rounded-xl bg-muted/40 p-1 border border-border/40 shrink-0">
      <button
        onClick={() => onViewChange("health")}
        className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
          activeView === "health"
            ? "bg-card text-emerald-600 dark:text-emerald-400 shadow-xs border border-border/60"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <Activity className="size-3.5" /> Health & Monitoring
      </button>

      <button
        onClick={() => onViewChange("automation")}
        className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
          activeView === "automation"
            ? "bg-card text-amber-600 dark:text-amber-400 shadow-xs border border-border/60"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <Zap className="size-3.5" /> Automation Center
      </button>

      <button
        onClick={() => onViewChange("integrations")}
        className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
          activeView === "integrations"
            ? "bg-card text-emerald-600 dark:text-emerald-400 shadow-xs border border-border/60"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <Layers className="size-3.5" /> Integrations
      </button>

      <button
        onClick={() => onViewChange("apikeys")}
        className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
          activeView === "apikeys"
            ? "bg-card text-teal-600 dark:text-teal-400 shadow-xs border border-border/60"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <Key className="size-3.5" /> API Keys
      </button>

      <button
        onClick={() => onViewChange("webhooks")}
        className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
          activeView === "webhooks"
            ? "bg-card text-indigo-600 dark:text-indigo-400 shadow-xs border border-border/60"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <Webhook className="size-3.5" /> Webhooks
      </button>

      <button
        onClick={() => onViewChange("audit")}
        className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
          activeView === "audit"
            ? "bg-card text-purple-600 dark:text-purple-400 shadow-xs border border-border/60"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <ShieldCheck className="size-3.5" /> Audit Log
      </button>

      <button
        onClick={() => onViewChange("backup")}
        className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
          activeView === "backup"
            ? "bg-card text-rose-600 dark:text-rose-400 shadow-xs border border-border/60"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <Download className="size-3.5" /> Backups
      </button>
    </div>
  );
}
