"use client";

import { useState, useEffect, useCallback } from "react";
import { RefreshCw, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import {
  getAutomationRulesAction,
  getNotificationsAction,
  getSystemApiKeysAction,
  getSystemAuditLogsAction,
  getSystemHealthStatusAction,
  getSystemWebhooksAction,
} from "@/features/system/actions/system-actions";
import { SystemStats } from "./system-stats";
import { SystemFilters, SystemViewType } from "./system-filters";
import { SystemHealthView } from "./system-health-view";
import { SystemAutomationView } from "./system-automation-view";
import { SystemIntegrationsView } from "./system-integrations-view";
import { SystemApiKeysView } from "./system-api-keys-view";
import { SystemWebhooksView } from "./system-webhooks-view";
import { SystemAuditLogsView } from "./system-audit-logs-view";
import { SystemImportExportView } from "./system-import-export-view";
import { SystemObservabilityView } from "./system-observability-view";
import { SystemEnterpriseSecurityView } from "./system-enterprise-security-view";

interface SystemDashboardProps {
  initialViewMode?: SystemViewType;
}

export function SystemDashboard({ initialViewMode = "health" }: SystemDashboardProps) {
  const [healthData, setHealthData] = useState<any>({
    status: "HEALTHY",
    database: { status: "ONLINE", latencyMs: 12, pool: "Neon PostgreSQL" },
    storage: { status: "ONLINE", provider: "Cloudflare R2 / S3", encrypted: true },
    aiEngine: { status: "ONLINE", model: "Gemini 2.5 Pro", statusText: "Knowledge Graph Active" },
    security: { status: "SECURE", rateLimit: "100 req/min", ssl: "TLS 1.3 Active" },
    systemUptime: "99.99%",
  });

  const [rules, setRules] = useState<any[]>([]);
  const [apiKeys, setApiKeys] = useState<any[]>([]);
  const [webhooks, setWebhooks] = useState<any[]>([]);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);

  const [stats, setStats] = useState({
    systemStatus: "HEALTHY",
    activeApiKeys: 0,
    activeWebhooks: 0,
    automationRulesCount: 0,
    dbLatencyMs: 12,
    auditLogsCount: 0,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [activeView, setActiveView] = useState<SystemViewType>(initialViewMode);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [resHealth, resRules, resKeys, resHooks, resLogs] = await Promise.all([
        getSystemHealthStatusAction(),
        getAutomationRulesAction(),
        getSystemApiKeysAction(),
        getSystemWebhooksAction(),
        getSystemAuditLogsAction(),
      ]);

      setHealthData(resHealth);
      setRules(resRules || []);
      setApiKeys(resKeys || []);
      setWebhooks(resHooks || []);
      setAuditLogs(resLogs || []);

      setStats({
        systemStatus: resHealth.status,
        activeApiKeys: (resKeys || []).length,
        activeWebhooks: (resHooks || []).length,
        automationRulesCount: (resRules || []).length,
        dbLatencyMs: resHealth.database.latencyMs,
        auditLogsCount: (resLogs || []).length,
      });
    } catch (err) {
      console.error("Failed to load system data", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="System Intelligence & Developer Control Matrix"
        title="Settings & System Intelligence"
        description="Configure automations, API keys, webhooks, third-party integrations, encrypted backup exports, and system health observability."
        actions={
          <Button variant="outline" size="sm" onClick={() => loadData()} disabled={isLoading}>
            <RefreshCw className={`size-4 ${isLoading ? "animate-spin" : ""}`} />
          </Button>
        }
      />

      <SystemStats stats={stats} />

      <SystemFilters activeView={activeView} onViewChange={setActiveView} />

      {isLoading ? (
        <div className="flex h-48 items-center justify-center rounded-2xl border border-border bg-card">
          <div className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      ) : activeView === "health" ? (
        <SystemHealthView health={healthData} />
      ) : activeView === "automation" ? (
        <SystemAutomationView rules={rules} onRefresh={loadData} />
      ) : activeView === "integrations" ? (
        <SystemIntegrationsView />
      ) : activeView === "apikeys" ? (
        <SystemApiKeysView apiKeys={apiKeys} onRefresh={loadData} />
      ) : activeView === "webhooks" ? (
        <SystemWebhooksView webhooks={webhooks} onRefresh={loadData} />
      ) : activeView === "audit" ? (
        <SystemAuditLogsView logs={auditLogs} />
      ) : activeView === "backup" ? (
        <SystemImportExportView />
      ) : activeView === "observability" ? (
        <SystemObservabilityView />
      ) : (
        <SystemEnterpriseSecurityView />
      )}
    </section>
  );
}
