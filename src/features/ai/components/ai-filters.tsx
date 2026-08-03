"use client";

import {
  Bot,
  Brain,
  History,
  Lightbulb,
  Network,
  Search,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export type AiViewType =
  | "graph"
  | "chat"
  | "timeline"
  | "recommendations"
  | "insights"
  | "search";

interface AiFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  activeView: AiViewType;
  onViewChange: (view: AiViewType) => void;
}

export function AiFilters({
  search,
  onSearchChange,
  activeView,
  onViewChange,
}: AiFiltersProps) {
  return (
    <div className="space-y-4 rounded-2xl border border-border/80 bg-card p-4 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            placeholder="Search AI Knowledge Graph nodes, entity relationships, or insights..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 h-9 text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-xl bg-muted/60 p-1 border border-border/60">
          <Button
            variant={activeView === "graph" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("graph")}
            className="h-7 text-xs gap-1.5 px-2.5 text-purple-500 font-semibold"
          >
            <Network className="size-3.5" />
            Knowledge Graph
          </Button>
          <Button
            variant={activeView === "chat" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("chat")}
            className="h-7 text-xs gap-1.5 px-2.5 text-primary font-semibold"
          >
            <Bot className="size-3.5" />
            Personal AI Assistant
          </Button>
          <Button
            variant={activeView === "timeline" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("timeline")}
            className="h-7 text-xs gap-1.5 px-2.5"
          >
            <History className="size-3.5" />
            Timeline Intelligence
          </Button>
          <Button
            variant={activeView === "recommendations" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("recommendations")}
            className="h-7 text-xs gap-1.5 px-2.5 text-amber-500 font-semibold"
          >
            <Sparkles className="size-3.5" />
            Recommendations
          </Button>
          <Button
            variant={activeView === "insights" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("insights")}
            className="h-7 text-xs gap-1.5 px-2.5"
          >
            <Lightbulb className="size-3.5" />
            Insight Center
          </Button>
          <Button
            variant={activeView === "search" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("search")}
            className="h-7 text-xs gap-1.5 px-2.5"
          >
            <Brain className="size-3.5" />
            Semantic Search
          </Button>
        </div>
      </div>
    </div>
  );
}
