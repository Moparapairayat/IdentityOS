"use client";

import { useState } from "react";
import { Bot, Sparkles, Copy, Check, FileText, Code, Layers, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { generateAiProjectSummaryAction } from "@/features/projects/actions/project-actions";

interface ProjectOption {
  id: string;
  name: string;
}

interface ProjectAiAssistantViewProps {
  projects: ProjectOption[];
}

export function ProjectAiAssistantView({ projects }: ProjectAiAssistantViewProps) {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id || "");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState<any | null>(null);
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const projectSelectOptions = projects.map((p) => ({
    value: p.id,
    label: p.name,
  }));

  const handleAnalyze = async () => {
    if (!selectedProjectId) return;
    setIsAnalyzing(true);
    try {
      const res = await generateAiProjectSummaryAction(selectedProjectId);
      setAiResult(res);
    } catch (err) {
      console.error("Failed to analyze project", err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <Bot className="size-8 text-primary mb-2" />
        <h3 className="text-lg font-semibold">No Projects Available for AI Analysis</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          Add projects to your hub to enable AI-powered tech stack detection, README generation, and architecture synthesis.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 text-primary">
            <Bot className="size-5" />
            AI Project Architecture & README Generator Suite
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Automated tech stack detection, README markdown generation, architecture synthesis, and difficulty estimation
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-64">
            <Select
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
              options={projectSelectOptions}
            />
          </div>
          <Button onClick={handleAnalyze} disabled={isAnalyzing} size="sm" className="gap-1.5 font-semibold">
            <Sparkles className="size-3.5" />
            {isAnalyzing ? "Analyzing..." : "Analyze Project"}
          </Button>
        </div>
      </div>

      {aiResult ? (
        <div className="space-y-5">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border/40 pb-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Target Project</span>
              <h4 className="text-lg font-bold text-foreground mt-0.5">{aiResult.projectName}</h4>
            </div>
            <div className="flex items-center gap-1.5">
              <Badge variant="secondary" className="text-xs font-semibold text-primary uppercase">
                {aiResult.category}
              </Badge>
              <Badge variant="outline" className="text-xs font-bold uppercase">
                {aiResult.difficulty} Difficulty
              </Badge>
            </div>
          </div>

          {/* Executive Summary */}
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 space-y-1.5">
            <h5 className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
              <FileText className="size-4" /> AI Executive Synthesis
            </h5>
            <p className="text-xs leading-relaxed text-foreground">{aiResult.summary}</p>
          </div>

          {/* Architecture Summary */}
          <div className="rounded-xl border border-border bg-muted/20 p-4 space-y-1.5">
            <h5 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Cpu className="size-4 text-purple-500" /> System Architecture Synthesis
            </h5>
            <p className="text-xs leading-relaxed text-foreground">{aiResult.architectureSummary}</p>
          </div>

          {/* Auto Detected Tech Stack */}
          {aiResult.detectedTech && (
            <div className="space-y-2">
              <h5 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Layers className="size-4 text-emerald-500" /> Auto-Detected Infrastructure & Tools
              </h5>
              <div className="flex flex-wrap gap-1.5">
                {aiResult.detectedTech.languages.map((item: string, i: number) => (
                  <Badge key={`lang-${i}`} variant="secondary" className="text-xs bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    Language: {item}
                  </Badge>
                ))}
                {aiResult.detectedTech.frameworks.map((item: string, i: number) => (
                  <Badge key={`fw-${i}`} variant="secondary" className="text-xs bg-purple-500/10 text-purple-600 dark:text-purple-400">
                    Framework: {item}
                  </Badge>
                ))}
                {aiResult.detectedTech.databases.map((item: string, i: number) => (
                  <Badge key={`db-${i}`} variant="secondary" className="text-xs bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    Database: {item}
                  </Badge>
                ))}
                {aiResult.detectedTech.cloud.map((item: string, i: number) => (
                  <Badge key={`cloud-${i}`} variant="secondary" className="text-xs bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    Cloud: {item}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Generated README.md Generator */}
          <div className="rounded-xl border border-border bg-muted/20 p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Code className="size-4 text-primary" /> Generated GitHub README.md
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleCopy(aiResult.readmeContent, "readme")}
                className="h-7 text-xs gap-1"
              >
                {copiedType === "readme" ? <Check className="size-3 text-emerald-500" /> : <Copy className="size-3" />}
                {copiedType === "readme" ? "Copied" : "Copy README.md"}
              </Button>
            </div>
            <pre className="text-xs font-mono bg-background p-3 rounded-lg border border-border/60 text-foreground overflow-x-auto whitespace-pre-wrap select-all leading-relaxed max-h-72">
              {aiResult.readmeContent}
            </pre>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <Sparkles className="size-8 text-primary/60 mb-2" />
          <p className="text-sm font-medium">Select a project above and click "Analyze Project"</p>
        </div>
      )}
    </div>
  );
}
