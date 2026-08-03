"use client";

import { Activity, Key, Webhook, Zap, ShieldCheck, Database } from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";

interface SystemStatsProps {
  stats: {
    systemStatus: string;
    activeApiKeys: number;
    activeWebhooks: number;
    automationRulesCount: number;
    dbLatencyMs: number;
    auditLogsCount: number;
  };
}

export function SystemStats({ stats }: SystemStatsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      <StatCard
        label="System Health"
        value={stats.systemStatus}
        detail="All core services online"
        icon={Activity}
      />
      <StatCard
        label="Active API Keys"
        value={stats.activeApiKeys}
        detail="REST & GraphQL tokens"
        icon={Key}
      />
      <StatCard
        label="Webhooks"
        value={stats.activeWebhooks}
        detail="Event dispatchers"
        icon={Webhook}
      />
      <StatCard
        label="Automations"
        value={stats.automationRulesCount}
        detail="Active smart triggers"
        icon={Zap}
      />
      <StatCard
        label="DB Latency"
        value={`${stats.dbLatencyMs}ms`}
        detail="Neon PostgreSQL pool"
        icon={Database}
      />
      <StatCard
        label="Audit Logs"
        value={stats.auditLogsCount}
        detail="Security events tracked"
        icon={ShieldCheck}
      />
    </div>
  );
}
