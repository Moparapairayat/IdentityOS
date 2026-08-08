"use client";

import { useState, useEffect, useCallback } from "react";
import { Brain, ShieldCheck, AlertTriangle, Clock, CheckCircle2, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { analyzeVaultIntelligenceAction } from "@/features/vault/actions/vault-actions";

export function VaultIntelligenceView() {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData]           = useState<any | null>(null);

  const runAudit = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await analyzeVaultIntelligenceAction();
      setData(res);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    runAudit();
  }, [runAudit]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-border/60 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
            <Brain className="size-5 text-indigo-500" />
            AI Security & Document Intelligence Engine
          </h3>
          <p className="text-xs text-muted-foreground">
            Automated Duplicate Detection · Expiry Risk Analysis · Zero-Trust Security Scoring
          </p>
        </div>
        <Button onClick={runAudit} disabled={isLoading} size="sm" className="gap-1.5 font-semibold text-xs">
          <Zap className="size-3.5" />
          {isLoading ? "Running AI Audit..." : "Run AI Security Audit"}
        </Button>
      </div>

      {!data ? (
        <div className="flex flex-col items-center justify-center py-14 rounded-2xl border border-dashed border-border bg-card text-center">
          <Brain className="size-12 text-indigo-500/40 mb-3" />
          <p className="text-sm font-bold text-foreground">AI Vault Intelligence</p>
          <p className="text-xs text-muted-foreground mt-1 max-w-xs">
            Click "Run AI Security Audit" to inspect document integrity, detect security vulnerabilities, and highlight critical expirations.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Overall Security Score Banner */}
          <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-5 flex items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold text-muted-foreground uppercase">Vault Health Score</span>
              <p className="text-3xl font-extrabold text-indigo-500">{data.overallSecurityScore}%</p>
              <p className="text-xs text-muted-foreground mt-1">{data.intelligenceSummary}</p>
            </div>
            <ShieldCheck className="size-12 text-indigo-500/30 shrink-0" />
          </div>

          {/* Security Issues Alert */}
          {data.securityIssues.length > 0 && (
            <div className="rounded-2xl border border-rose-500/30 bg-rose-500/5 p-4 space-y-2">
              <h5 className="text-xs font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                <AlertTriangle className="size-4" /> Security Vunerabilities Found ({data.securityIssues.length})
              </h5>
              <ul className="space-y-1">
                {data.securityIssues.map((issue: string, i: number) => (
                  <li key={i} className="text-xs text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
                    <span className="text-rose-500">•</span> {issue}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Critical Expirations */}
          {data.criticalExpiring.length > 0 && (
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 space-y-3">
              <h5 className="text-xs font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                <Clock className="size-4" /> Critical Expirations (≤ 30 Days)
              </h5>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {data.criticalExpiring.map((doc: any, i: number) => (
                  <div key={i} className="flex items-center justify-between p-2.5 rounded-xl bg-card border border-amber-500/20">
                    <div>
                      <p className="text-xs font-bold text-foreground">{doc.title}</p>
                      <p className="text-[10px] text-muted-foreground">{doc.category}</p>
                    </div>
                    <Badge variant="destructive" className="text-[9px]">
                      {doc.daysUntil} days left
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AI Recommendations */}
          {data.recommendations.length > 0 && (
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
              <h5 className="text-xs font-bold text-foreground flex items-center gap-2">
                <CheckCircle2 className="size-4 text-emerald-500" />
                AI Recommended Actions
              </h5>
              <ul className="space-y-2">
                {data.recommendations.map((rec: string, i: number) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                    <span className="text-emerald-500 font-bold">→</span> {rec}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
