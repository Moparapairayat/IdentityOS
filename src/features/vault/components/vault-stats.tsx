"use client";

import { ShieldCheck, FileKey, AlertTriangle, LockKeyhole } from "lucide-react";

interface VaultStatsProps {
  stats: {
    totalDocuments: number;
    activeDocuments: number;
    expiringIn30Days: number;
    vaultSecurityScore: number;
  };
}

export function VaultStats({ stats }: VaultStatsProps) {
  const statItems = [
    {
      label: "Total Documents",
      value: stats.totalDocuments,
      icon: FileKey,
      color: "text-blue-500 bg-blue-500/10 border-blue-500/20",
    },
    {
      label: "Active Protected",
      value: stats.activeDocuments,
      icon: LockKeyhole,
      color: "text-indigo-500 bg-indigo-500/10 border-indigo-500/20",
    },
    {
      label: "Expiring Soon (30d)",
      value: stats.expiringIn30Days,
      icon: AlertTriangle,
      color: stats.expiringIn30Days > 0 ? "text-amber-500 bg-amber-500/10 border-amber-500/20" : "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    },
    {
      label: "Security Score",
      value: `${stats.vaultSecurityScore}%`,
      icon: ShieldCheck,
      color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {statItems.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3.5 shadow-sm transition-all hover:shadow-md"
          >
            <div className={`p-2.5 rounded-xl border ${item.color}`}>
              <Icon className="size-4" />
            </div>
            <div>
              <p className="text-lg font-extrabold text-foreground">{item.value}</p>
              <p className="text-[11px] font-medium text-muted-foreground">{item.label}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
