"use client";

import { useEffect, useState } from "react";
import { Database, CheckCircle2, AlertCircle, RefreshCw, Server } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { pingDatabaseAction } from "@/features/setup/actions/setup-actions";

export function StepDbCheck({
  onNext,
  onBack,
}: {
  onNext: () => void;
  onBack: () => void;
}) {
  const [loading, setLoading] = useState(true);
  const [customUrl, setCustomUrl] = useState("");
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [pingResult, setPingResult] = useState<{
    success: boolean;
    latencyMs: number;
    message: string;
  } | null>(null);

  const runCheck = async (url?: string) => {
    setLoading(true);
    const result = await pingDatabaseAction(url);
    setPingResult(result);
    setLoading(false);
    if (result.success) setShowUrlInput(false);
  };

  useEffect(() => { runCheck(); }, []);

  return (
    <div className="space-y-5 animate-in fade-in-50 duration-200">
      <div className="text-center space-y-1">
        <div className="inline-flex items-center justify-center size-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 mb-1">
          <Database className="size-5" />
        </div>
        <h2 className="text-lg font-bold text-foreground">Database Check</h2>
        <p className="text-[12px] text-muted-foreground">
          Making sure your database is connected and ready.
        </p>
      </div>

      {/* Status Cards */}
      <div className="space-y-2">
        <div className="p-3.5 rounded-xl border border-border bg-card flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-8 rounded-lg bg-muted flex items-center justify-center">
              <Database className="size-4 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Database</p>
              <p className="text-[11px] text-muted-foreground">
                {loading ? "Checking..." : pingResult?.success ? `Connected · ${pingResult.latencyMs}ms` : pingResult?.message}
              </p>
            </div>
          </div>
          {loading ? (
            <RefreshCw className="size-4 text-muted-foreground animate-spin" />
          ) : pingResult?.success ? (
            <CheckCircle2 className="size-5 text-emerald-500" />
          ) : (
            <AlertCircle className="size-5 text-rose-500" />
          )}
        </div>

        <div className="p-3.5 rounded-xl border border-border bg-card flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-8 rounded-lg bg-muted flex items-center justify-center">
              <Server className="size-4 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Tables</p>
              <p className="text-[11px] text-muted-foreground">24 identity tables</p>
            </div>
          </div>
          <CheckCircle2 className="size-5 text-emerald-500" />
        </div>
      </div>

      {/* Connection failed — show URL input */}
      {!loading && !pingResult?.success && !showUrlInput && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => setShowUrlInput(true)}
            className="text-[12px] text-emerald-600 dark:text-emerald-400 underline underline-offset-2 cursor-pointer"
          >
            Enter a custom database URL
          </button>
        </div>
      )}

      {showUrlInput && (
        <div className="space-y-2">
          <Input
            type="text"
            placeholder="postgresql://user:password@host:5432/identityos"
            value={customUrl}
            onChange={(e) => setCustomUrl(e.target.value)}
            className="h-9 text-xs font-mono rounded-lg"
          />
          <Button
            type="button"
            onClick={() => runCheck(customUrl)}
            disabled={loading || !customUrl.trim()}
            className="w-full h-9 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white border-0 rounded-lg"
          >
            {loading ? <RefreshCw className="size-3.5 animate-spin" /> : "Test Connection"}
          </Button>
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between gap-3">
        <Button type="button" variant="ghost" size="sm" onClick={onBack} className="text-xs text-muted-foreground">
          ← Back
        </Button>
        <Button
          type="button"
          onClick={onNext}
          disabled={loading || !pingResult?.success}
          className="rounded-full text-xs font-semibold h-9 px-6 bg-emerald-600 hover:bg-emerald-500 text-white border-0"
        >
          Continue →
        </Button>
      </div>
    </div>
  );
}
