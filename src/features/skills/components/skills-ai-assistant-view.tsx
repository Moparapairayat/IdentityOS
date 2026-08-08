"use client";

import { useState, useEffect, useCallback } from "react";
import { Bot, Sparkles, Brain, FileCheck, RefreshCw, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { autoScanAndDetectSkillsAction } from "@/features/skills/actions/skill-actions";

interface SkillsAiAssistantViewProps {
  onRefresh: () => void;
}

export function SkillsAiAssistantView({ onRefresh }: SkillsAiAssistantViewProps) {
  const [isScanning, setIsScanning] = useState(true);
  const [scanResult, setScanResult] = useState<any | null>(null);

  const handleScanPlatform = useCallback(async () => {
    setIsScanning(true);
    try {
      const res = await autoScanAndDetectSkillsAction();
      setScanResult(res.data);
      onRefresh();
    } catch (err) {
      console.error("AI Skill Detection failed", err);
    } finally {
      setIsScanning(false);
    }
  }, [onRefresh]);

  useEffect(() => {
    handleScanPlatform();
  }, [handleScanPlatform]);

  return (
    <div className="space-y-6 rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 text-primary">
            <Bot className="size-5" />
            AI Automated Skill Detection & Confidence Engine
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Scans projects, certificates, research publications, and GitHub repos to extract skills and link verifiable proof
          </p>
        </div>

        <Button onClick={handleScanPlatform} disabled={isScanning} size="sm" className="gap-1.5 font-semibold">
          <Sparkles className="size-3.5" />
          {isScanning ? "Scanning Platform..." : "Scan & Auto-Detect Skills"}
        </Button>
      </div>

      {scanResult ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
                <CheckCircle2 className="size-6" />
              </div>
              <div>
                <h4 className="font-bold text-foreground text-sm">AI Platform Scan Complete</h4>
                <p className="text-xs text-muted-foreground">
                  Scanned Projects, Certificates, Research Papers, and Developer Accounts
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Badge variant="default" className="bg-emerald-600 text-white font-mono">
                {scanResult.createdCount} New Skills Added
              </Badge>
              <Badge variant="outline" className="font-mono">
                {scanResult.totalDetected} Total Capabilities Found
              </Badge>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <Brain className="size-8 text-primary/60 mb-2" />
          <p className="text-sm font-medium">Click "Scan & Auto-Detect Skills" above to run AI intelligence across IdentityOS</p>
        </div>
      )}
    </div>
  );
}
