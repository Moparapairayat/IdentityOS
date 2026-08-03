"use client";

import { useState } from "react";
import { Bot, Sparkles, ShieldCheck, ShieldAlert, CheckCircle2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { runAiPrivacyCheckAction } from "@/features/share/actions/share-actions";

export function ShareAiAssistantView() {
  const [isScanning, setIsScanning] = useState(false);
  const [privacyResult, setPrivacyResult] = useState<any | null>(null);

  const handleRunPrivacyAudit = async () => {
    setIsScanning(true);
    try {
      const res = await runAiPrivacyCheckAction();
      setPrivacyResult(res);
    } catch (err) {
      console.error("AI Privacy check failed", err);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="space-y-6 rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 text-primary">
            <Bot className="size-5" />
            AI Privacy Check & Security Risk Analysis Engine
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Scans active share links for unexpired public access, missing password PINs, and over-broad module permissions
          </p>
        </div>

        <Button onClick={handleRunPrivacyAudit} disabled={isScanning} size="sm" className="gap-1.5 font-semibold">
          <Sparkles className="size-3.5" />
          {isScanning ? "Scanning Privacy Settings..." : "Run AI Privacy Check"}
        </Button>
      </div>

      {privacyResult ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
                <ShieldCheck className="size-6" />
              </div>
              <div>
                <h4 className="font-bold text-foreground text-sm">Privacy Audit Completed</h4>
                <p className="text-xs text-muted-foreground">
                  Scanned {privacyResult.totalActive} active share link configurations
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Badge variant="default" className="bg-emerald-600 text-white font-mono">
                {privacyResult.safetyScore}% Safety Score
              </Badge>
              <Badge variant="outline" className="font-mono">
                {privacyResult.riskCount} Risk Warnings
              </Badge>
            </div>
          </div>

          {privacyResult.risks.length > 0 && (
            <div className="space-y-2.5">
              <span className="text-xs font-bold uppercase text-muted-foreground">Detected Security Risk Warnings</span>
              {privacyResult.risks.map((risk: any, idx: number) => (
                <div key={idx} className="rounded-xl border border-amber-500/40 bg-amber-500/5 p-3.5 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-foreground">{risk.title}</span>
                    <Badge variant="destructive" className="text-[9px]">
                      {risk.severity} SEVERITY
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{risk.issue}</p>
                  <p className="text-xs font-semibold text-primary">Recommendation: {risk.recommendation}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <ShieldCheck className="size-8 text-primary/60 mb-2" />
          <p className="text-sm font-medium">Click "Run AI Privacy Check" to analyze all share links for privacy risks</p>
        </div>
      )}
    </div>
  );
}
