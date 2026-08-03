"use client";

import { Activity, Database, HardDrive, Cpu, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface SystemHealthViewProps {
  health: {
    status: string;
    database: { status: string; latencyMs: number; pool: string };
    storage: { status: string; provider: string; encrypted: boolean };
    aiEngine: { status: string; model: string; statusText: string };
    security: { status: string; rateLimit: string; ssl: string };
    systemUptime: string;
  };
}

export function SystemHealthView({ health }: SystemHealthViewProps) {
  return (
    <div className="space-y-6">
      <div className="border-b border-border/60 pb-3 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
            <Activity className="size-5 text-emerald-500" />
            System Health & Infrastructure Observability
          </h3>
          <p className="text-xs text-muted-foreground">
            Real-time status monitoring for PostgreSQL pool, Cloud Storage, AI Engine, and Security Gateways
          </p>
        </div>
        <Badge variant="default" className="bg-emerald-600 text-white font-mono gap-1">
          <CheckCircle2 className="size-3.5" /> Uptime {health.systemUptime}
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Database Health */}
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex size-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
              <Database className="size-5" />
            </div>
            <Badge variant="default" className="bg-emerald-600 text-white text-[10px]">
              {health.database.status}
            </Badge>
          </div>
          <div>
            <h4 className="font-bold text-sm text-foreground">Neon PostgreSQL</h4>
            <p className="text-xs text-muted-foreground">Pool: {health.database.pool}</p>
            <p className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 mt-1">
              Latency: {health.database.latencyMs}ms
            </p>
          </div>
        </div>

        {/* Cloud Storage */}
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <HardDrive className="size-5" />
            </div>
            <Badge variant="default" className="bg-emerald-600 text-white text-[10px]">
              {health.storage.status}
            </Badge>
          </div>
          <div>
            <h4 className="font-bold text-sm text-foreground">Vault Storage</h4>
            <p className="text-xs text-muted-foreground">Provider: {health.storage.provider}</p>
            <p className="text-xs font-semibold text-primary mt-1">AES-256 Encryption Active</p>
          </div>
        </div>

        {/* AI Engine */}
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex size-9 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
              <Cpu className="size-5" />
            </div>
            <Badge variant="default" className="bg-emerald-600 text-white text-[10px]">
              {health.aiEngine.status}
            </Badge>
          </div>
          <div>
            <h4 className="font-bold text-sm text-foreground">AI Knowledge Graph</h4>
            <p className="text-xs text-muted-foreground">Model: {health.aiEngine.model}</p>
            <p className="text-xs font-semibold text-purple-500 mt-1">{health.aiEngine.statusText}</p>
          </div>
        </div>

        {/* Security */}
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex size-9 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
              <ShieldCheck className="size-5" />
            </div>
            <Badge variant="default" className="bg-emerald-600 text-white text-[10px]">
              {health.security.status}
            </Badge>
          </div>
          <div>
            <h4 className="font-bold text-sm text-foreground">Security Gateways</h4>
            <p className="text-xs text-muted-foreground">{health.security.rateLimit}</p>
            <p className="text-xs font-semibold text-amber-500 mt-1">{health.security.ssl}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
