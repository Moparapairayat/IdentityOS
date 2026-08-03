"use client";

import { useState } from "react";
import { Network, Sparkles, FolderKanban, Award, BookOpen, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface GraphData {
  nodes: {
    id: string;
    label: string;
    type: string; // "skill" | "evidence" | "project"
    category?: string;
    level?: string;
    confidence?: number;
    evidenceCount?: number;
  }[];
  edges: {
    source: string;
    target: string;
    strength: number;
    label?: string;
  }[];
}

interface SkillsGraphViewProps {
  graphData: GraphData;
}

export function SkillsGraphView({ graphData }: SkillsGraphViewProps) {
  const [selectedNode, setSelectedNode] = useState<any | null>(null);

  if (!graphData.nodes || graphData.nodes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <Network className="size-8 text-purple-500 mb-2" />
        <h3 className="text-lg font-semibold">No Skill Graph Data Generated</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          Add skills, projects, and certificates to visualize your interactive Skill Relationship Graph.
        </p>
      </div>
    );
  }

  const skillNodes = graphData.nodes.filter((n) => n.type === "skill");
  const nonSkillNodes = graphData.nodes.filter((n) => n.type !== "skill");

  return (
    <div className="space-y-6">
      <div className="border-b border-border/60 pb-3 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
            <Network className="size-5 text-purple-500" />
            Interactive Skills & Evidence Graph Matrix
          </h3>
          <p className="text-xs text-muted-foreground">
            Visual topology connecting core Skills ↔ Projects ↔ Certificates ↔ Research Publications
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs">
            {graphData.nodes.length} Nodes
          </Badge>
          <Badge variant="outline" className="text-xs font-mono text-purple-500">
            {graphData.edges.length} Connections
          </Badge>
        </div>
      </div>

      {/* Interactive Visual Container */}
      <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-gradient-to-b from-card via-background to-card p-6 shadow-sm min-h-[420px] flex flex-col justify-between">
        {/* Node Legend */}
        <div className="flex flex-wrap items-center gap-3 border-b border-border/40 pb-3 text-xs">
          <span className="font-semibold text-muted-foreground">Graph Legend:</span>
          <span className="inline-flex items-center gap-1 text-primary font-bold">
            <span className="size-3 rounded-full bg-primary inline-block" /> Skill Nodes
          </span>
          <span className="inline-flex items-center gap-1 text-emerald-500 font-bold">
            <span className="size-3 rounded-full bg-emerald-500 inline-block" /> Project Evidence
          </span>
          <span className="inline-flex items-center gap-1 text-purple-500 font-bold">
            <span className="size-3 rounded-full bg-purple-500 inline-block" /> Certificates
          </span>
        </div>

        {/* Nodes Canvas Layout */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 my-6">
          {graphData.nodes.slice(0, 16).map((node) => {
            const isSkill = node.type === "skill";

            return (
              <div
                key={node.id}
                onClick={() => setSelectedNode(node)}
                className={`cursor-pointer rounded-xl border p-3 transition-all hover:scale-105 ${
                  isSkill
                    ? "border-primary/40 bg-primary/10 hover:border-primary shadow-sm"
                    : "border-border bg-card/60 hover:border-emerald-500/50"
                }`}
              >
                <div className="flex items-center gap-2">
                  {isSkill ? (
                    <Sparkles className="size-4 text-primary shrink-0" />
                  ) : (
                    <FolderKanban className="size-4 text-emerald-500 shrink-0" />
                  )}
                  <span className="font-bold text-xs text-foreground line-clamp-1">{node.label}</span>
                </div>
                {isSkill && (
                  <div className="mt-1.5 flex items-center justify-between text-[10px] text-muted-foreground font-mono">
                    <span>{node.level}</span>
                    <span className="font-bold text-primary">{node.confidence}%</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Inspector Box */}
        {selectedNode && (
          <div className="rounded-xl border border-purple-500/30 bg-purple-500/5 p-3.5 flex items-center justify-between text-xs">
            <div>
              <span className="text-[10px] uppercase font-bold text-purple-500">Selected Node Details</span>
              <h4 className="font-bold text-foreground text-sm">{selectedNode.label}</h4>
              <p className="text-muted-foreground text-[11px]">
                Type: {selectedNode.type} • Category: {selectedNode.category || "General"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedNode(null)}
              className="text-muted-foreground hover:text-foreground text-xs"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
