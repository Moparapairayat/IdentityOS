"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, Sparkles, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import {
  addEvidenceToSkillAction,
  archiveSkillAction,
  createSkillAction,
  deleteSkillAction,
  duplicateSkillAction,
  getLearningTimelineAction,
  getSkillAnalyticsAction,
  getSkillGraphAction,
  getSkillsAction,
  getSkillStatsAction,
  toggleFeaturedSkillAction,
  togglePinnedSkillAction,
  unarchiveSkillAction,
  updateSkillAction,
} from "@/features/skills/actions/skill-actions";
import { SkillsStats } from "./skills-stats";
import { SkillsFilters, SkillViewType } from "./skills-filters";
import { SkillsGridView } from "./skills-grid-view";
import { SkillsTableView } from "./skills-table-view";
import { SkillsEvidenceCenter } from "./skills-evidence-center";
import { SkillsGraphView } from "./skills-graph-view";
import { SkillsTimelineView } from "./skills-timeline-view";
import { SkillsAnalyticsView } from "./skills-analytics-view";
import { SkillsAiAssistantView } from "./skills-ai-assistant-view";
import { SkillsIntelligenceView } from "./skills-intelligence-view";
import { SkillRecordFormDialog } from "./skill-record-form-dialog";
import { SkillDetailModal } from "./skill-detail-modal";

interface SkillsDashboardProps {
  initialViewMode?: SkillViewType;
}

export function SkillsDashboard({ initialViewMode = "grid" }: SkillsDashboardProps) {
  const [records, setRecords] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalSkills: 0,
    verifiedSkills: 0,
    totalEvidenceCount: 0,
    avgConfidence: 80,
    topCategory: "PROGRAMMING",
    learningProgress: 85,
  });
  const [analyticsData, setAnalyticsData] = useState({
    categoryChartData: [],
    levelChartData: [],
    evidenceTypeChartData: [],
    totalSkills: 0,
  });
  const [timelineItems, setTimelineItems] = useState<any[]>([]);
  const [graphData, setGraphData] = useState<{ nodes: any[]; edges: any[] }>({ nodes: [], edges: [] });

  const [isLoading, setIsLoading] = useState(true);
  const [activeView, setActiveView] = useState<SkillViewType>(initialViewMode);

  // Filters
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [level, setLevel] = useState("ALL");
  const [verificationStatus, setVerificationStatus] = useState("ALL");
  const [sortBy, setSortBy] = useState("confidence");
  const [isArchived, setIsArchived] = useState(false);

  // Modals
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedForEdit, setSelectedForEdit] = useState<any | null>(null);

  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedForDetail, setSelectedForDetail] = useState<any | null>(null);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      const queryParams: any = {
        search: search || undefined,
        category: category !== "ALL" ? category : undefined,
        level: level !== "ALL" ? level : undefined,
        verificationStatus: verificationStatus !== "ALL" ? verificationStatus : undefined,
        isArchived,
        sortBy,
      };

      const [resSkills, resStats, resAnalytics, resTimeline, resGraph] = await Promise.all([
        getSkillsAction(queryParams),
        getSkillStatsAction(),
        getSkillAnalyticsAction(),
        getLearningTimelineAction(),
        getSkillGraphAction(),
      ]);

      setRecords(resSkills.records || []);
      setStats(resStats);
      setAnalyticsData(resAnalytics as any);
      setTimelineItems(resTimeline || []);
      setGraphData(resGraph || { nodes: [], edges: [] });
    } catch (err) {
      console.error("Failed to load skills data", err);
    } finally {
      setIsLoading(false);
    }
  }, [search, category, level, verificationStatus, isArchived, sortBy]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleResetFilters = () => {
    setSearch("");
    setCategory("ALL");
    setLevel("ALL");
    setVerificationStatus("ALL");
    setSortBy("confidence");
    setIsArchived(false);
  };

  const handleCreateSubmit = async (values: any) => {
    if (selectedForEdit) {
      await updateSkillAction(selectedForEdit.id, values);
    } else {
      await createSkillAction(values);
    }
    loadData();
  };

  const handleEditClick = (record: any) => {
    setSelectedForEdit(record);
    setIsFormOpen(true);
  };

  const handleAddClick = () => {
    setSelectedForEdit(null);
    setIsFormOpen(true);
  };

  const handleViewClick = (record: any) => {
    setSelectedForDetail(record);
    setIsDetailOpen(true);
  };

  const handleAddEvidence = (record: any) => {
    setSelectedForEdit(record);
    setIsFormOpen(true);
  };

  const handleDuplicate = async (id: string) => {
    await duplicateSkillAction(id);
    loadData();
  };

  const handleTogglePinned = async (id: string) => {
    await togglePinnedSkillAction(id);
    loadData();
  };

  const handleToggleFeatured = async (id: string) => {
    await toggleFeaturedSkillAction(id);
    loadData();
  };

  const handleArchive = async (id: string, currentArchived: boolean) => {
    if (currentArchived) {
      await unarchiveSkillAction(id);
    } else {
      await archiveSkillAction(id);
    }
    loadData();
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this skill?")) {
      await deleteSkillAction(id);
      loadData();
    }
  };

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Evidence-Based Capability & Expertise Matrix"
        title="Skills Intelligence Engine"
        description="Centralized AI engine linking technical skills to real projects, certificates, research publications, and verified identity records."
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => loadData()}
              disabled={isLoading}
              className="h-10 rounded-full px-4 text-xs font-semibold gap-1.5 border-emerald-800/20 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/10"
            >
              <RefreshCw className={`size-3.5 ${isLoading ? "animate-spin" : ""}`} /> Refresh
            </Button>
            <Button
              onClick={handleAddClick}
              size="sm"
              className="h-10 rounded-full px-5 font-bold text-xs gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm border-0"
            >
              <Plus className="size-4" /> Catalog Skill
            </Button>
          </div>
        }
      />

      {/* Module Category Quick Pills */}
      <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1">
        {[
          { label: "All Skills", category: "ALL" },
          { label: "Programming", category: "PROGRAMMING" },
          { label: "Frameworks", category: "FRAMEWORKS" },
          { label: "Databases", category: "DATABASES" },
          { label: "Cloud & DevOps", category: "CLOUD" },
          { label: "AI & ML", category: "ARTIFICIAL_INTELLIGENCE" },
          { label: "Cyber Security", category: "CYBER_SECURITY" },
        ].map((mod) => (
          <button
            key={mod.category}
            type="button"
            onClick={() => setCategory(mod.category)}
            className={`text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all ${
              category === mod.category
                ? "bg-primary text-primary-foreground border-primary shadow-sm"
                : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
            }`}
          >
            {mod.label}
          </button>
        ))}
      </div>

      <SkillsStats stats={stats} />

      <SkillsFilters
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        level={level}
        onLevelChange={setLevel}
        verificationStatus={verificationStatus}
        onVerificationStatusChange={setVerificationStatus}
        sortBy={sortBy}
        onSortByChange={setSortBy}
        isArchived={isArchived}
        onIsArchivedChange={setIsArchived}
        activeView={activeView}
        onViewChange={setActiveView}
        onResetFilters={handleResetFilters}
      />

      {isLoading ? (
        <div className="flex h-48 items-center justify-center rounded-2xl border border-border bg-card">
          <div className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      ) : activeView === "grid" ? (
        <SkillsGridView
          records={records}
          onView={handleViewClick}
          onEdit={handleEditClick}
          onAddEvidence={handleAddEvidence}
          onDuplicate={handleDuplicate}
          onTogglePinned={handleTogglePinned}
          onToggleFeatured={handleToggleFeatured}
          onArchive={handleArchive}
          onDelete={handleDelete}
        />
      ) : activeView === "table" ? (
        <SkillsTableView
          records={records}
          onView={handleViewClick}
          onEdit={handleEditClick}
          onAddEvidence={handleAddEvidence}
          onDuplicate={handleDuplicate}
          onTogglePinned={handleTogglePinned}
          onToggleFeatured={handleToggleFeatured}
          onArchive={handleArchive}
          onDelete={handleDelete}
        />
      ) : activeView === "evidence" ? (
        <SkillsEvidenceCenter skills={records} onAddEvidence={handleAddEvidence} />
      ) : activeView === "graph" ? (
        <SkillsGraphView graphData={graphData} />
      ) : activeView === "timeline" ? (
        <SkillsTimelineView timelineItems={timelineItems} onView={handleViewClick} />
      ) : activeView === "analytics" ? (
        <SkillsAnalyticsView data={analyticsData} />
      ) : activeView === "ai" ? (
        <SkillsAiAssistantView onRefresh={loadData} />
      ) : (
        <SkillsIntelligenceView />
      )}

      {/* Form Modal */}
      <SkillRecordFormDialog
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleCreateSubmit}
        initialData={selectedForEdit}
        title={selectedForEdit ? "Edit Skill Record" : "Catalog New Skill"}
      />

      {/* Detail Modal */}
      <SkillDetailModal
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        record={selectedForDetail}
      />
    </section>
  );
}
