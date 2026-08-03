"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, Sparkles, RefreshCw, Network } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import {
  buildFullKnowledgeGraphAction,
  generateAiInsightsAction,
  generateAiRecommendationsAction,
  getKnowledgeGraphDataAction,
  getTimelineIntelligenceAction,
} from "@/features/ai/actions/ai-actions";
import { AiStats } from "./ai-stats";
import { AiFilters, AiViewType } from "./ai-filters";
import { AiKnowledgeGraphView } from "./ai-knowledge-graph-view";
import { AiAssistantChatView } from "./ai-assistant-chat-view";
import { AiTimelineIntelligenceView } from "./ai-timeline-intelligence-view";
import { AiRecommendationsView } from "./ai-recommendations-view";
import { AiInsightsView } from "./ai-insights-view";
import { AiSemanticSearchView } from "./ai-semantic-search-view";
import { AiRagEngineView } from "./ai-rag-engine-view";
import { AiReasoningEngineView } from "./ai-reasoning-engine-view";
import { AiPredictionsView } from "./ai-predictions-view";

interface AiDashboardProps {
  initialViewMode?: AiViewType;
}

export function AiDashboard({ initialViewMode = "graph" }: AiDashboardProps) {
  const [graphData, setGraphData] = useState<{ nodes: any[]; edges: any[] }>({ nodes: [], edges: [] });
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [insights, setInsights] = useState<any[]>([]);
  const [timelineItems, setTimelineItems] = useState<any[]>([]);

  const [stats, setStats] = useState({
    totalNodes: 0,
    totalEdges: 0,
    avgConfidence: 96,
    totalInsights: 0,
    totalRecommendations: 0,
    aiHealthScore: 98,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isBuildingGraph, setIsBuildingGraph] = useState(false);
  const [activeView, setActiveView] = useState<AiViewType>(initialViewMode);
  const [search, setSearch] = useState("");

  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [resGraph, resRecs, resInsights, resTimeline] = await Promise.all([
        getKnowledgeGraphDataAction(),
        generateAiRecommendationsAction(),
        generateAiInsightsAction(),
        getTimelineIntelligenceAction(),
      ]);

      const gData = resGraph || { nodes: [], edges: [] };
      setGraphData(gData);
      setRecommendations(resRecs || []);
      setInsights(resInsights || []);
      setTimelineItems(resTimeline || []);

      setStats({
        totalNodes: gData.nodes.length,
        totalEdges: gData.edges.length,
        avgConfidence: 96,
        totalInsights: (resInsights || []).length,
        totalRecommendations: (resRecs || []).length,
        aiHealthScore: 98,
      });
    } catch (err) {
      console.error("Failed to load AI data", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleBuildGraph = async () => {
    setIsBuildingGraph(true);
    try {
      await buildFullKnowledgeGraphAction();
      await loadData();
    } catch (err) {
      console.error("Build graph failed", err);
    } finally {
      setIsBuildingGraph(false);
    }
  };

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Personal Intelligence & Entity Relationship Engine"
        title="AI Brain & Knowledge Graph"
        description="Intelligent multi-entity knowledge graph connecting every piece of identity information across Profile, Academics, Certificates, Research, Projects, Skills, and Resumes."
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => loadData()} disabled={isLoading}>
              <RefreshCw className={`size-4 ${isLoading ? "animate-spin" : ""}`} />
            </Button>
            <Button onClick={handleBuildGraph} disabled={isBuildingGraph} size="sm" className="gap-1.5 font-semibold">
              <Sparkles className="size-4" />
              {isBuildingGraph ? "Rebuilding Graph..." : "Rebuild AI Knowledge Graph"}
            </Button>
          </div>
        }
      />

      <AiStats stats={stats} />

      <AiFilters
        search={search}
        onSearchChange={setSearch}
        activeView={activeView}
        onViewChange={setActiveView}
      />

      {isLoading ? (
        <div className="flex h-48 items-center justify-center rounded-2xl border border-border bg-card">
          <div className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      ) : activeView === "graph" ? (
        <AiKnowledgeGraphView graphData={graphData} />
      ) : activeView === "chat" ? (
        <AiAssistantChatView />
      ) : activeView === "timeline" ? (
        <AiTimelineIntelligenceView timelineItems={timelineItems} />
      ) : activeView === "recommendations" ? (
        <AiRecommendationsView recommendations={recommendations} />
      ) : activeView === "insights" ? (
        <AiInsightsView insights={insights} />
      ) : activeView === "search" ? (
        <AiSemanticSearchView />
      ) : activeView === "rag" ? (
        <AiRagEngineView />
      ) : activeView === "reasoning" ? (
        <AiReasoningEngineView />
      ) : (
        <AiPredictionsView />
      )}
    </section>
  );
}
