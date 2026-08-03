"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, BookOpenCheck, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import {
  archiveResearchPaperAction,
  createResearchPaperAction,
  deleteResearchPaperAction,
  duplicateResearchPaperAction,
  getResearchAnalyticsAction,
  getResearchPapersAction,
  getResearchStatsAction,
  getResearchTimelineAction,
  unarchiveResearchPaperAction,
  updateResearchPaperAction,
} from "@/features/research/actions/research-actions";
import { ResearchStats } from "./research-stats";
import { ResearchFilters, ResearchViewType } from "./research-filters";
import { ResearchGridView } from "./research-grid-view";
import { ResearchTableView } from "./research-table-view";
import { ResearchTimelineView } from "./research-timeline-view";
import { ResearchAnalyticsView } from "./research-analytics-view";
import { ResearchAiAssistantView } from "./research-ai-assistant-view";
import { ResearchIntelligenceView } from "./research-intelligence-view";
import { ResearchRecordFormDialog } from "./research-record-form-dialog";
import { ResearchDetailModal } from "./research-detail-modal";

export function ResearchDashboard() {
  const [records, setRecords] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalPublications: 0,
    publishedCount: 0,
    inReviewOrDraftCount: 0,
    totalCitations: 0,
    datasetsAndCodeCount: 0,
    topArea: "Artificial Intelligence",
  });
  const [analyticsData, setAnalyticsData] = useState({
    categoryChartData: [],
    yearlyChartData: [],
    typeChartData: [],
    totalPublications: 0,
  });
  const [timelineItems, setTimelineItems] = useState<any[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [activeView, setActiveView] = useState<ResearchViewType>("grid");

  // Filter States
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [publicationType, setPublicationType] = useState("ALL");
  const [publicationStatus, setPublicationStatus] = useState("ALL");
  const [sortBy, setSortBy] = useState("newest");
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
        publicationType: publicationType !== "ALL" ? publicationType : undefined,
        publicationStatus: publicationStatus !== "ALL" ? publicationStatus : undefined,
        isArchived,
        sortBy,
      };

      const [resPapers, resStats, resAnalytics, resTimeline] = await Promise.all([
        getResearchPapersAction(queryParams),
        getResearchStatsAction(),
        getResearchAnalyticsAction(),
        getResearchTimelineAction(),
      ]);

      setRecords(resPapers.records || []);
      setStats(resStats);
      setAnalyticsData(resAnalytics as any);
      setTimelineItems(resTimeline || []);
    } catch (err) {
      console.error("Failed to load research records", err);
    } finally {
      setIsLoading(false);
    }
  }, [search, category, publicationType, publicationStatus, isArchived, sortBy]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleResetFilters = () => {
    setSearch("");
    setCategory("ALL");
    setPublicationType("ALL");
    setPublicationStatus("ALL");
    setSortBy("newest");
    setIsArchived(false);
  };

  const handleCreateSubmit = async (values: any) => {
    if (selectedForEdit) {
      await updateResearchPaperAction(selectedForEdit.id, values);
    } else {
      await createResearchPaperAction(values);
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
    if (typeof record === "string") {
      const found = records.find((r) => r.id === record);
      setSelectedForDetail(found || null);
    } else {
      setSelectedForDetail(record);
    }
    setIsDetailOpen(true);
  };

  const handleDuplicate = async (id: string) => {
    await duplicateResearchPaperAction(id);
    loadData();
  };

  const handleArchive = async (id: string, currentArchived: boolean) => {
    if (currentArchived) {
      await unarchiveResearchPaperAction(id);
    } else {
      await archiveResearchPaperAction(id);
    }
    loadData();
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this research output?")) {
      await deleteResearchPaperAction(id);
      loadData();
    }
  };

  const paperOptionsForAi = records.map((r) => ({ id: r.id, title: r.title }));

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Scholar & Open Research Repository"
        title="Research Center"
        description="Organize journal publications, conference proceedings, preprints, datasets, posters, software, and AI summaries."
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
              <Plus className="size-4" /> Add Research Output
            </Button>
          </div>
        }
      />

      {/* Module Quick Filter Pills */}
      <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1">
        {[
          { label: "All Outputs", type: "ALL" },
          { label: "Journals", type: "JOURNAL_PUBLICATION" },
          { label: "Conferences", type: "CONFERENCE_PUBLICATION" },
          { label: "Books & Chapters", type: "BOOK_CHAPTER" },
          { label: "Reports & Whitepapers", type: "TECHNICAL_REPORT" },
          { label: "Preprints", type: "PREPRINT" },
          { label: "Datasets", type: "DATASET" },
          { label: "Posters & Slides", type: "POSTER" },
          { label: "Research Notes", type: "RESEARCH_NOTE" },
        ].map((mod) => (
          <button
            key={mod.type}
            type="button"
            onClick={() => setPublicationType(mod.type)}
            className={`text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all ${
              publicationType === mod.type
                ? "bg-primary text-primary-foreground border-primary shadow-sm"
                : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
            }`}
          >
            {mod.label}
          </button>
        ))}
      </div>

      <ResearchStats stats={stats} />

      <ResearchFilters
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        publicationType={publicationType}
        onPublicationTypeChange={setPublicationType}
        publicationStatus={publicationStatus}
        onPublicationStatusChange={setPublicationStatus}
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
        <ResearchGridView
          records={records}
          onView={handleViewClick}
          onEdit={handleEditClick}
          onDuplicate={handleDuplicate}
          onArchive={handleArchive}
          onDelete={handleDelete}
        />
      ) : activeView === "table" ? (
        <ResearchTableView
          records={records}
          onView={handleViewClick}
          onEdit={handleEditClick}
          onDuplicate={handleDuplicate}
          onArchive={handleArchive}
          onDelete={handleDelete}
        />
      ) : activeView === "timeline" ? (
        <ResearchTimelineView timelineItems={timelineItems} onView={handleViewClick} />
      ) : activeView === "analytics" ? (
        <ResearchAnalyticsView data={analyticsData} />
      ) : activeView === "ai" ? (
        <ResearchAiAssistantView papers={paperOptionsForAi} />
      ) : (
        <ResearchIntelligenceView />
      )}

      {/* Form Modal */}
      <ResearchRecordFormDialog
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleCreateSubmit}
        initialData={selectedForEdit}
        title={selectedForEdit ? "Edit Research Record" : "Add New Research Output"}
      />

      {/* Detail Modal */}
      <ResearchDetailModal
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        record={selectedForDetail}
      />
    </section>
  );
}
