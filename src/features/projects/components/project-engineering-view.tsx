"use client";

import { useState, useEffect, useCallback } from "react";
import { Cpu, Sparkles, GitBranch, Github, Code2, ShieldAlert, FileCode2, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  analyzeProjectEngineeringHealthAction,
  fetchRepositoryMetadataAction,
} from "@/features/projects/actions/project-actions";

export function ProjectEngineeringView() {
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [healthData, setHealthData] = useState<any | null>(null);
  const [repoQuery, setRepoQuery] = useState("");
  const [repoMeta, setRepoMeta] = useState<any | null>(null);

  const handleRunEngineeringAudit = useCallback(async () => {
    setIsAnalyzing(true);
    try {
      const res = await analyzeProjectEngineeringHealthAction();
      setHealthData(res);
    } catch (err) {
      console.error("Engineering health audit failed", err);
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  useEffect(() => {
    handleRunEngineeringAudit();
  }, [handleRunEngineeringAudit]);

  const handleSyncRepo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!repoQuery.trim()) return;

    try {
      const res = await fetchRepositoryMetadataAction(repoQuery);
      setRepoMeta(res);
    } catch (err) {
      console.error("Sync repo failed", err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-border/60 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
            <Cpu className="size-5 text-blue-500" />
            AI Engineering Intelligence & Repository Platform
          </h3>
          <p className="text-xs text-muted-foreground">
            GitHub Repository Sync, Code Quality Audits, Maintainability & Security Scores, and Mermaid Architecture Synthesis
          </p>
        </div>

        <Button onClick={handleRunEngineeringAudit} disabled={isAnalyzing} size="sm" className="gap-1.5 font-semibold text-xs">
          <Sparkles className="size-3.5" /> {isAnalyzing ? "Auditing Repository Health..." : "Run Engineering Audit"}
        </Button>
      </div>

      {/* GitHub Repo Sync Form */}
      <form onSubmit={handleSyncRepo} className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
        <h4 className="font-bold text-sm text-foreground">GitHub / GitLab Repository Intelligence Sync</h4>
        <div className="flex items-center gap-3">
          <Input
            placeholder="Enter Repository URL (e.g. https://github.com/user/identityos)..."
            value={repoQuery}
            onChange={(e) => setRepoQuery(e.target.value)}
            className="text-xs h-9"
          />
          <Button type="submit" size="sm" className="gap-1.5 font-semibold shrink-0">
            <Github className="size-3.5" /> Sync Repository
          </Button>
        </div>
      </form>

      {/* Repo Sync Output */}
      {repoMeta && (
        <div className="rounded-2xl border border-blue-500/30 bg-blue-500/5 p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <Badge variant="default" className="bg-blue-600 text-white text-[10px]">
              REPO INTELLIGENCE ({repoMeta.syncStatus})
            </Badge>
            <span className="text-xs font-mono font-bold text-blue-500">{repoMeta.license}</span>
          </div>

          <div>
            <h4 className="font-bold text-sm text-foreground">{repoMeta.repoName}</h4>
            <p className="text-xs text-muted-foreground">{repoMeta.primaryLanguage} • ⭐ {repoMeta.stars} Stars • 🍴 {repoMeta.forks} Forks</p>
          </div>

          <div className="p-3 rounded-lg border border-border/60 bg-card text-xs space-y-1">
            <span className="text-[10px] font-bold text-muted-foreground uppercase block">Latest Commit</span>
            <p className="font-mono text-foreground">{repoMeta.latestCommitMsg}</p>
          </div>
        </div>
      )}

      {/* Health Audit Output */}
      {healthData ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <span className="text-xs font-semibold text-muted-foreground">Overall Health Score</span>
              <p className="text-2xl font-extrabold text-blue-500 mt-1">{healthData.overallHealth}%</p>
              <p className="text-[11px] text-muted-foreground">Production Grade</p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <span className="text-xs font-semibold text-muted-foreground">Security Score</span>
              <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">{healthData.securityScore}%</p>
              <p className="text-[11px] text-muted-foreground">Zero vulnerabilities</p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <span className="text-xs font-semibold text-muted-foreground">Maintainability</span>
              <p className="text-2xl font-extrabold text-purple-500 mt-1">{healthData.maintainabilityScore}%</p>
              <p className="text-[11px] text-muted-foreground">Clean Architecture</p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <span className="text-xs font-semibold text-muted-foreground">Documentation</span>
              <p className="text-2xl font-extrabold text-amber-500 mt-1">{healthData.documentationScore}%</p>
              <p className="text-[11px] text-muted-foreground">README & OpenAPI Docs</p>
            </div>
          </div>

          {/* Recommendations & Complexity */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-3">
            <h4 className="font-bold text-sm text-foreground flex items-center gap-2">
              <Code2 className="size-4 text-blue-500" />
              Code Complexity Rating
            </h4>
            <p className="text-xs font-semibold text-muted-foreground">{healthData.codeComplexity}</p>

            <div className="border-t border-border/60 pt-3 space-y-2">
              <span className="text-xs font-bold text-primary block uppercase">AI Engineering Recommendations</span>
              <ul className="space-y-1 text-xs text-muted-foreground list-disc pl-4">
                {healthData.recommendations.map((r: string, i: number) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-10 rounded-2xl border border-dashed border-border bg-card text-center">
          <Cpu className="size-8 text-blue-500/60 mb-2" />
          <p className="text-sm font-medium">Click "Run Engineering Audit" to analyze codebase maintainability, security, and repository health</p>
        </div>
      )}
    </div>
  );
}
