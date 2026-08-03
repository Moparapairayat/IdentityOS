"use client";

import { useState, useEffect } from "react";
import { Activity, Cpu, Server, ShieldCheck, Database, Zap, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getSystemObservabilityMetricsAction } from "@/features/system/actions/system-actions";

export function SystemObservabilityView() {
  const [data, setData]           = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadMetrics = async () => {
    setIsLoading(true);
    try {
      const res = await getSystemObservabilityMetricsAction();
      setData(res);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadMetrics();
  }, []);

  if (isLoading) {
    return (
      <div className="flex h-48 items-center justify-center rounded-2xl border border-border bg-card">
        <div className="size-8 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Activity className="size-6 text-indigo-500 shrink-0" />
          <div>
            <h3 className="text-sm font-bold text-foreground">Real-Time System Observability</h3>
            <p className="text-xs text-muted-foreground">Database latency, background queue health & AI engine throughput monitoring.</p>
          </div>
        </div>
        <Button onClick={loadMetrics} size="sm" variant="outline" className="gap-1.5 text-xs font-semibold">
          <RefreshCw className={`size-3.5 ${isLoading ? "animate-spin" : ""}`} /> Refresh Metrics
        </Button>
      </div>

      {/* Services Health Matrix */}
      <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
        <h4 className="text-xs font-bold text-foreground flex items-center gap-2">
          <Server className="size-4 text-indigo-500" />
          Microservice & Infrastructure Health
        </h4>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {data.services.map((service: any) => (
            <div key={service.name} className="p-3.5 rounded-xl border border-border/60 bg-muted/20 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-foreground">{service.name}</span>
                <Badge variant="default" className="bg-emerald-600 text-white font-mono text-[9px]">
                  {service.status}
                </Badge>
              </div>
              <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                <span>Latency: {service.latencyMs}ms</span>
                <span>Load: {service.load}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Counters */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Active API Keys",      value: data.counters.apiKeys,          color: "text-blue-500" },
          { label: "Active Webhooks",      value: data.counters.webhooks,         color: "text-purple-500" },
          { label: "Automation Rules",     value: data.counters.automationRules,  color: "text-amber-500" },
          { label: "Total Audit Records",  value: data.counters.auditLogs,        color: "text-emerald-500" },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-border bg-card p-4 shadow-sm text-center">
            <p className={`text-2xl font-extrabold ${item.color}`}>{item.value}</p>
            <span className="text-[10px] font-semibold text-muted-foreground">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
