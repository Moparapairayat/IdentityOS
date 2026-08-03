"use client";

import { BarChart3, ShieldCheck, AlertTriangle, LockKeyhole, FileKey, CheckCircle2, TrendingUp, FolderGit2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface VaultAnalyticsViewProps {
  data: any;
}

export function VaultAnalyticsView({ data }: VaultAnalyticsViewProps) {
  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center py-16 rounded-2xl border border-dashed border-border bg-card text-center">
        <BarChart3 className="size-10 text-indigo-500/40 mb-3" />
        <p className="text-sm font-bold text-foreground">No Vault Analytics Available</p>
      </div>
    );
  }

  const totalDocs = data.totalDocuments || 1;

  return (
    <div className="space-y-5 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="rounded-2xl border border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 via-indigo-500/5 to-transparent p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold border border-emerald-500/30 shrink-0">
            <ShieldCheck className="size-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              Zero Trust Analytics Engine
              <Badge variant="secondary" className="text-[10px] bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                100% Operational
              </Badge>
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">{data.analyticsSummary}</p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 bg-card/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-border text-xs font-semibold shrink-0">
          <TrendingUp className="size-4 text-emerald-500" />
          <span>Security Score: <strong className="text-emerald-500">{data.vaultSecurityScore}%</strong></span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {[
          { label: "Total Records", value: data.totalDocuments, color: "text-foreground", badge: "Total", bg: "bg-card" },
          { label: "Active Library", value: data.activeDocuments, color: "text-emerald-500", badge: "Active", bg: "bg-emerald-500/5" },
          { label: "Archived Records", value: data.archivedDocuments, color: "text-muted-foreground", badge: "Vaulted", bg: "bg-card" },
          { label: "Expired Evidence", value: data.expiredDocuments, color: "text-rose-500", badge: "Expired", bg: "bg-rose-500/5" },
          { label: "Expiring (30d)", value: data.expiringIn30Days, color: data.expiringIn30Days > 0 ? "text-amber-500" : "text-emerald-500", badge: "Review", bg: "bg-amber-500/5" },
          { label: "Zero-Trust Score", value: `${data.vaultSecurityScore}%`, color: "text-indigo-500", badge: "Verified", bg: "bg-indigo-500/5" },
        ].map((item) => (
          <div key={item.label} className={`rounded-2xl border border-border/80 ${item.bg} p-3.5 shadow-2xs space-y-1`}>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-muted-foreground tracking-wider uppercase">{item.badge}</span>
            </div>
            <p className={`text-2xl font-black ${item.color}`}>{item.value}</p>
            <p className="text-[11px] font-medium text-muted-foreground line-clamp-1">{item.label}</p>
          </div>
        ))}
      </div>

      {/* 2-Column Split Distribution Section */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Category Breakdown Card */}
        <div className="rounded-2xl border border-border bg-card p-5 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <h4 className="text-xs font-bold text-foreground flex items-center gap-2">
              <FileKey className="size-4 text-indigo-500" />
              Document Category Distribution
            </h4>
            <Badge variant="outline" className="text-[10px] font-semibold">
              {Object.keys(data.categoryBreakdown || {}).length} Categories
            </Badge>
          </div>

          <div className="space-y-3">
            {Object.entries(data.categoryBreakdown || {}).map(([cat, count]: [string, any]) => {
              const pct = Math.round((count / totalDocs) * 100);
              return (
                <div key={cat} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-foreground capitalize flex items-center gap-1.5">
                      <FolderGit2 className="size-3.5 text-muted-foreground" />
                      {cat.toLowerCase().replace(/_/g, " ")}
                    </span>
                    <span className="font-bold text-foreground">
                      {count} <span className="text-muted-foreground font-normal">({pct}%)</span>
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full bg-indigo-500 transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Security Classification Breakdown Card */}
        <div className="rounded-2xl border border-border bg-card p-5 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <h4 className="text-xs font-bold text-foreground flex items-center gap-2">
              <LockKeyhole className="size-4 text-emerald-500" />
              Security Classification Levels
            </h4>
            <Badge variant="outline" className="text-[10px] font-semibold">
              {Object.keys(data.securityLevelBreakdown || {}).length} Levels
            </Badge>
          </div>

          <div className="space-y-3">
            {Object.entries(data.securityLevelBreakdown || {}).map(([level, count]: [string, any]) => {
              const pct = Math.round((count / totalDocs) * 100);
              const colorClass =
                level === "TOP_SECRET" ? "bg-rose-500" :
                level === "SECRET" ? "bg-amber-500" :
                level === "CONFIDENTIAL" ? "bg-indigo-500" :
                level === "INTERNAL" ? "bg-blue-500" : "bg-sky-500";

              return (
                <div key={level} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-foreground flex items-center gap-1.5">
                      <ShieldCheck className="size-3.5 text-emerald-500" />
                      {level}
                    </span>
                    <span className="font-bold text-foreground">
                      {count} <span className="text-muted-foreground font-normal">({pct}%)</span>
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                    <div
                      className={`h-full rounded-full ${colorClass} transition-all duration-500`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
