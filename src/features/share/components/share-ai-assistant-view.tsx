"use client";

import { useState, useEffect, useCallback } from "react";
import { Bot, Sparkles, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ShareAiAssistantView() {
  const [isScanning, setIsScanning] = useState(true);
  const [privacyResult, setPrivacyResult] = useState<any | null>(null);

  const handleRunPrivacyAudit = useCallback(async () => {
    setIsScanning(true);
    try {
      const { runAiPrivacyCheckAction } = await import("@/features/share/actions/share-actions");
      const res = await runAiPrivacyCheckAction();
      setPrivacyResult(res);
    } catch (err) {
      console.error("AI Privacy check failed", err);
    } finally {
      setIsScanning(false);
    }
  }, []);

  useEffect(() => {
    handleRunPrivacyAudit();
  }, [handleRunPrivacyAudit]);

  return (
    <div className="space-y-6 rounded-3xl border border-emerald-500/30 bg-emerald-950/20 p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-emerald-500/20 pb-4">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-2xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-bold">
            <Bot className="size-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
              AI Privacy Suite
            </h3>
            <p className="text-xs text-muted-foreground">
              Automated scan for unexpired links, missing PINs, and over-broad permissions
            </p>
          </div>
        </div>

        <Button
          onClick={handleRunPrivacyAudit}
          disabled={isScanning}
          size="sm"
          className="h-9 px-4 rounded-xl font-bold text-xs gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white cursor-pointer"
        >
          <Sparkles className="size-3.5" />
          {isScanning ? "Scanning Settings..." : "Run AI Privacy Check"}
        </Button>
      </div>

      {privacyResult ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-2xl border border-emerald-500/30 bg-white/70 dark:bg-slate-900/60 p-4">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <ShieldCheck className="size-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">Privacy Audit Completed</h4>
                <p className="text-xs text-muted-foreground">
                  Scanned {privacyResult.totalActive} active share link configurations
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                {privacyResult.safetyScore}% Safety Score
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                {privacyResult.riskCount} Risk Warnings
              </span>
            </div>
          </div>

          {privacyResult.risks.length > 0 && (
            <div className="space-y-2.5">
              <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Detected Security Warnings</span>
              {privacyResult.risks.map((risk: any, idx: number) => (
                <div key={idx} className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-900 dark:text-slate-100">{risk.title}</span>
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-rose-500/10 text-rose-600 border border-rose-500/20">
                      {risk.severity} SEVERITY
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{risk.issue}</p>
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Recommendation: {risk.recommendation}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-10 text-center space-y-2">
          <ShieldCheck className="size-8 text-emerald-600 dark:text-emerald-400" />
          <p className="text-xs font-medium text-muted-foreground">Click "Run AI Privacy Check" to analyze all share links for privacy risks</p>
        </div>
      )}
    </div>
  );
}
