"use client";

import { useState } from "react";
import { Network, Sparkles, FolderKanban, Award, BookOpen, Layers, ShieldCheck, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface GraphData {
  nodes: {
    id: string;
    label: string;
    type: string;
    category?: string;
    confidence?: number;
  }[];
  edges: {
    source: string;
    target: string;
    relationship: string;
    strength: number;
  }[];
}

interface AiKnowledgeGraphViewProps {
  graphData: GraphData;
}

export function AiKnowledgeGraphView({ graphData }: AiKnowledgeGraphViewProps) {
  const [selectedNode, setSelectedNode] = useState<any | null>(null);

  if (!graphData.nodes || graphData.nodes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <Network className="size-8 text-purple-500 mb-2" />
        <h3 className="text-lg font-semibold">No Knowledge Graph Data Built</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          Click "Rebuild AI Knowledge Graph" to scan your IdentityOS database and generate full topology.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-border/60 pb-3 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
            <Network className="size-5 text-purple-500" />
            Interactive AI Knowledge Graph Explorer
          </h3>
          <p className="text-xs text-muted-foreground">
            Multi-entity topology graph linking Skills ↔ Projects ↔ Research Papers ↔ Certificates ↔ Resumes
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs font-mono">
            {graphData.nodes.length} Nodes
          </Badge>
          <Badge variant="outline" className="text-xs font-mono text-purple-500">
            {graphData.edges.length} Edges
          </Badge>
        </div>
      </div>

      {/* Visual Canvas Layout */}
      <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-gradient-to-b from-card via-background to-card p-6 shadow-sm min-h-[440px] flex flex-col justify-between">
        {/* Legend Header */}
        <div className="flex flex-wrap items-center gap-3 border-b border-border/40 pb-3 text-xs">
          <span className="font-semibold text-muted-foreground">Node Legend:</span>
          <span className="inline-flex items-center gap-1 text-primary font-bold">
            <span className="size-3 rounded-full bg-primary inline-block" /> Skill Nodes
          </span>
          <span className="inline-flex items-center gap-1 text-emerald-500 font-bold">
            <span className="size-3 rounded-full bg-emerald-500 inline-block" /> Projects
          </span>
          <span className="inline-flex items-center gap-1 text-purple-500 font-bold">
            <span className="size-3 rounded-full bg-purple-500 inline-block" /> Certificates
          </span>
          <span className="inline-flex items-center gap-1 text-amber-500 font-bold">
            <span className="size-3 rounded-full bg-amber-500 inline-block" /> Research
          </span>
        </div>

        {/* Nodes Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 my-6">
          {graphData.nodes.slice(0, 16).map((node) => {
            const isSkill = node.type === "SKILL";
            const isProj = node.type === "PROJECT";
            const isCert = node.type === "CERTIFICATE";

            return (
              <div
                key={node.id}
                onClick={() => setSelectedNode(node)}
                className={`cursor-pointer rounded-xl border p-3 transition-all hover:scale-105 ${
                  isSkill
                    ? "border-primary/40 bg-primary/10 hover:border-primary shadow-xs"
                    : isProj
                    ? "border-emerald-500/40 bg-emerald-500/10 hover:border-emerald-500"
                    : isCert
                    ? "border-purple-500/40 bg-purple-500/10 hover:border-purple-500"
                    : "border-border bg-card hover:border-amber-500"
                }`}
              >
                <div className="flex items-center gap-2">
                  {isSkill ? (
                    <Sparkles className="size-4 text-primary shrink-0" />
                  ) : isProj ? (
                    <FolderKanban className="size-4 text-emerald-500 shrink-0" />
                  ) : isCert ? (
                    <Award className="size-4 text-purple-500 shrink-0" />
                  ) : (
                    <BookOpen className="size-4 text-amber-500 shrink-0" />
                  )}
                  <span className="font-bold text-xs text-foreground line-clamp-1">{node.label}</span>
                </div>
                <div className="mt-1.5 flex items-center justify-between text-[10px] text-muted-foreground font-mono">
                  <span>{node.type}</span>
                  <span className="font-bold text-primary">{node.confidence}%</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Inspector Detail Box */}
        {selectedNode && (
          <div className="rounded-xl border border-purple-500/40 bg-purple-500/5 p-4 flex items-center justify-between text-xs">
            <div>
              <span className="text-[10px] uppercase font-bold text-purple-500">Selected Entity Node</span>
              <h4 className="font-bold text-foreground text-sm">{selectedNode.label}</h4>
              <p className="text-muted-foreground text-[11px]">
                Type: {selectedNode.type} • Category: {selectedNode.category || "General"} • Confidence: {selectedNode.confidence}%
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedNode(null)}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
