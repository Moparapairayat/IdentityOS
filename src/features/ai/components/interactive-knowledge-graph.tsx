"use client";

import { useState, useEffect, useRef } from "react";
import { Layers, Sparkles, Filter, ShieldCheck, Cpu, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface GraphNode {
  id: string;
  title: string;
  category: "ACADEMIC" | "CERTIFICATE" | "RESEARCH" | "PROJECT" | "SKILL" | "VAULT";
  x: number;
  y: number;
  connections: string[];
}

const CATEGORY_COLORS: Record<string, string> = {
  ACADEMIC: "#3b82f6", // Blue
  CERTIFICATE: "#10b981", // Emerald
  RESEARCH: "#8b5cf6", // Violet
  PROJECT: "#f59e0b", // Amber
  SKILL: "#6366f1", // Indigo
  VAULT: "#f43f5e", // Rose
};

const DEFAULT_NODES: GraphNode[] = [
  { id: "node-1", title: "Master of Science in Computer Science", category: "ACADEMIC", x: 150, y: 120, connections: ["node-2", "node-3"] },
  { id: "node-2", title: "Deep Learning & LLM Architecture", category: "SKILL", x: 300, y: 80, connections: ["node-4", "node-5"] },
  { id: "node-3", title: "AWS Certified Solutions Architect", category: "CERTIFICATE", x: 260, y: 220, connections: ["node-5"] },
  { id: "node-4", title: "IdentityOS AI Intelligence Engine", category: "PROJECT", x: 480, y: 100, connections: ["node-6"] },
  { id: "node-5", title: "Zero Trust Digital Vault Security", category: "VAULT", x: 440, y: 240, connections: ["node-6"] },
  { id: "node-6", title: "Sovereign AI Identity Research Paper", category: "RESEARCH", x: 620, y: 160, connections: [] },
];

export function InteractiveKnowledgeGraph({
  nodes = DEFAULT_NODES,
  onNodeClick,
}: {
  nodes?: GraphNode[];
  onNodeClick?: (node: GraphNode) => void;
}) {
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(nodes[0] || null);
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const filteredNodes = activeCategory === "ALL"
    ? nodes
    : nodes.filter((n) => n.category === activeCategory);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw Connection Edges
      filteredNodes.forEach((node) => {
        node.connections.forEach((targetId) => {
          const targetNode = filteredNodes.find((n) => n.id === targetId);
          if (targetNode) {
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(targetNode.x, targetNode.y);
            ctx.strokeStyle = "rgba(99, 102, 241, 0.25)";
            ctx.lineWidth = 1.5;
            ctx.setLineDash([4, 4]);
            ctx.stroke();
            ctx.setLineDash([]);
          }
        });
      });

      // Draw Nodes
      filteredNodes.forEach((node) => {
        const isSelected = selectedNode?.id === node.id;
        const color = CATEGORY_COLORS[node.category] || "#6366f1";
        const pulse = Math.sin(time + node.x) * 2;
        const radius = isSelected ? 12 + pulse : 8;

        // Outer Glow
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius + 6, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? `${color}40` : `${color}20`;
        ctx.fill();

        // Node Circle
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Node Label
        ctx.font = isSelected ? "bold 11px sans-serif" : "10px sans-serif";
        ctx.fillStyle = isSelected ? "#ffffff" : "#94a3b8";
        ctx.fillText(
          node.title.length > 25 ? node.title.slice(0, 22) + "..." : node.title,
          node.x - 30,
          node.y + radius + 14
        );
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationFrameId);
  }, [filteredNodes, selectedNode]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const clicked = filteredNodes.find((n) => {
      const dist = Math.hypot(n.x - clickX, n.y - clickY);
      return dist <= 20;
    });

    if (clicked) {
      setSelectedNode(clicked);
      if (onNodeClick) onNodeClick(clicked);
    }
  };

  return (
    <div className="space-y-4 rounded-3xl border border-border bg-card p-5 shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/60 pb-3">
        <div>
          <h3 className="text-base font-bold flex items-center gap-2 text-foreground">
            <Cpu className="size-5 text-indigo-500" />
            Interactive Knowledge Graph Visualizer
          </h3>
          <p className="text-xs text-muted-foreground">
            Click nodes to explore multi-dimensional identity relationships
          </p>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {["ALL", "SKILL", "PROJECT", "CERTIFICATE", "RESEARCH", "VAULT"].map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setActiveCategory(cat)}
              className="h-7 text-[10px] px-2.5 font-bold uppercase"
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      <div className="relative rounded-2xl border border-border bg-slate-950 overflow-hidden">
        <canvas
          ref={canvasRef}
          width={750}
          height={320}
          onClick={handleCanvasClick}
          className="w-full h-[320px] cursor-pointer"
        />

        {selectedNode && (
          <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-indigo-500/30 bg-slate-900/90 backdrop-blur-md p-3 flex items-center justify-between gap-4 text-white shadow-xl">
            <div className="min-w-0">
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">
                Selected Graph Node · {selectedNode.category}
              </span>
              <h4 className="text-xs font-bold text-white truncate mt-0.5">{selectedNode.title}</h4>
            </div>
            <Badge variant="outline" className="text-[10px] border-indigo-500/40 text-indigo-300 font-mono shrink-0">
              {selectedNode.connections.length} Connected Nodes
            </Badge>
          </div>
        )}
      </div>
    </div>
  );
}
