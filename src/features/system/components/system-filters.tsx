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
import { Button } from "@/components/ui/button";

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
    <div className="rounded-2xl border border-border/80 bg-card p-3 shadow-sm">
      <div className="flex flex-wrap items-center gap-1.5 bg-muted/60 p-1 rounded-xl border border-border/60">
        <Button
          variant={activeView === "health" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => onViewChange("health")}
          className="h-8 text-xs gap-1.5 font-semibold text-emerald-600 dark:text-emerald-400"
        >
          <Activity className="size-3.5" />
          Health & Monitoring
        </Button>
        <Button
          variant={activeView === "automation" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => onViewChange("automation")}
          className="h-8 text-xs gap-1.5 font-semibold text-amber-500"
        >
          <Zap className="size-3.5" />
          Automation Center
        </Button>
        <Button
          variant={activeView === "integrations" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => onViewChange("integrations")}
          className="h-8 text-xs gap-1.5 font-semibold text-primary"
        >
          <Layers className="size-3.5" />
          Integration Hub
        </Button>
        <Button
          variant={activeView === "apikeys" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => onViewChange("apikeys")}
          className="h-8 text-xs gap-1.5 font-semibold"
        >
          <Key className="size-3.5" />
          API Keys
        </Button>
        <Button
          variant={activeView === "webhooks" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => onViewChange("webhooks")}
          className="h-8 text-xs gap-1.5 font-semibold"
        >
          <Webhook className="size-3.5" />
          Webhooks
        </Button>
        <Button
          variant={activeView === "audit" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => onViewChange("audit")}
          className="h-8 text-xs gap-1.5 font-semibold"
        >
          <ShieldCheck className="size-3.5" />
          Audit Logs
        </Button>
        <Button
          variant={activeView === "backup" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => onViewChange("backup")}
          className="h-8 text-xs gap-1.5 font-semibold text-purple-500"
        >
          <Download className="size-3.5" />
          Backup & Import/Export
        </Button>
        <Button
          variant={activeView === "observability" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => onViewChange("observability")}
          className="h-8 text-xs gap-1.5 font-semibold text-indigo-500"
        >
          <Activity className="size-3.5 text-indigo-500" />
          Observability
        </Button>
        <Button
          variant={activeView === "enterprise_security" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => onViewChange("enterprise_security")}
          className="h-8 text-xs gap-1.5 font-semibold text-rose-500"
        >
          <ShieldCheck className="size-3.5 text-rose-500" />
          Enterprise Security
        </Button>
      </div>
    </div>
  );
}
