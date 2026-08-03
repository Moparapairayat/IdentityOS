"use client";

import { BarChart3, ShieldCheck, AlertTriangle, LockKeyhole, FileKey } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface VaultAnalyticsViewProps {
  data: any;
}

export function VaultAnalyticsView({ data }: VaultAnalyticsViewProps) {
  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center py-12 rounded-2xl border border-dashed border-border bg-card text-center">
        <BarChart3 className="size-10 text-indigo-500/40 mb-3" />
        <p className="text-sm font-bold">No Vault Analytics Available</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-4 flex items-start gap-3">
        <ShieldCheck className="size-5 text-indigo-500 mt-0.5 shrink-0" />
        <div>
          <p className="text-sm font-bold text-foreground">Zero Trust Vault Analytics</p>
          <p className="text-xs text-muted-foreground mt-0.5">{data.analyticsSummary}</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {[
          { label: "Total Documents", value: data.totalDocuments, color: "text-foreground" },
          { label: "Active",          value: data.activeDocuments, color: "text-emerald-500" },
          { label: "Archived",        value: data.archivedDocuments, color: "text-muted-foreground" },
          { label: "Expired",         value: data.expiredDocuments, color: "text-rose-500" },
          { label: "Expiring (30d)",  value: data.expiringIn30Days, color: data.expiringIn30Days > 0 ? "text-amber-500" : "text-emerald-500" },
          { label: "Security Score",  value: `${data.vaultSecurityScore}%`, color: "text-indigo-500" },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-border bg-card p-4 shadow-sm text-center">
            <p className={`text-2xl font-extrabold ${item.color}`}>{item.value}</p>
            <span className="text-[10px] font-semibold text-muted-foreground">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Category Breakdown */}
      {Object.keys(data.categoryBreakdown || {}).length > 0 && (
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
          <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
            <FileKey className="size-4 text-indigo-500" />
            Document Category Distribution
          </h4>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {Object.entries(data.categoryBreakdown).map(([cat, count]: [string, any]) => (
              <div key={cat} className="flex items-center justify-between p-2.5 rounded-xl bg-muted/30 border border-border/60">
                <span className="text-xs font-semibold text-foreground capitalize">{cat.toLowerCase().replace(/_/g, " ")}</span>
                <Badge variant="secondary" className="text-[10px]">{count}</Badge>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Security Level Breakdown */}
      {Object.keys(data.securityLevelBreakdown || {}).length > 0 && (
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
          <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
            <LockKeyhole className="size-4 text-emerald-500" />
            Security Classification Levels
          </h4>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {Object.entries(data.securityLevelBreakdown).map(([level, count]: [string, any]) => (
              <div key={level} className="flex items-center justify-between p-2.5 rounded-xl bg-muted/30 border border-border/60">
                <span className="text-xs font-semibold text-foreground">{level}</span>
                <Badge variant="outline" className="text-[10px] font-bold">{count}</Badge>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
