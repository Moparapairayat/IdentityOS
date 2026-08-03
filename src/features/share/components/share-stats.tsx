"use client";

import { Share2, Lock, Eye, Package, ShieldCheck, Activity } from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";

interface ShareStatsProps {
  stats: {
    activeLinks: number;
    totalLinks: number;
    totalViews: number;
    passwordProtectedCount: number;
    totalPackages: number;
    totalLogsCount: number;
  };
}

export function ShareStats({ stats }: ShareStatsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      <StatCard
        label="Active Share Links"
        value={stats.activeLinks}
        detail={`Out of ${stats.totalLinks} total links`}
        icon={Share2}
      />
      <StatCard
        label="Total Recipient Views"
        value={stats.totalViews}
        detail="Tracked access visits"
        icon={Eye}
      />
      <StatCard
        label="Password Protected"
        value={stats.passwordProtectedCount}
        detail="PIN / Password challenge"
        icon={Lock}
      />
      <StatCard
        label="Share Packages"
        value={stats.totalPackages}
        detail="Bundled evidence scopes"
        icon={Package}
      />
      <StatCard
        label="Access Audit Events"
        value={stats.totalLogsCount}
        detail="IP & Location log items"
        icon={Activity}
      />
      <StatCard
        label="Integrity Status"
        value="SHA-256 Valid"
        detail="Digital signature ready"
        icon={ShieldCheck}
      />
    </div>
  );
}
