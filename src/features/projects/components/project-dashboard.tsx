"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, FolderKanban, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import {
  archiveProjectAction,
  createProjectAction,
  deleteProjectAction,
  duplicateProjectAction,
  getMediaGalleryAction,
  getProjectAnalyticsAction,
  getProjectsAction,
  getProjectStatsAction,
  getProjectTimelineAction,
  getTechnologyLibraryAction,
  toggleFeaturedProjectAction,
  togglePinnedProjectAction,
  unarchiveProjectAction,
  updateProjectAction,
} from "@/features/projects/actions/project-actions";
import { ProjectStats } from "./project-stats";
import { ProjectFilters, ProjectViewType } from "./project-filters";
import { ProjectGridView } from "./project-grid-view";
import { ProjectTableView } from "./project-table-view";
import { ProjectPortfolioShowcase } from "./project-portfolio-showcase";
import { ProjectTimelineView } from "./project-timeline-view";
import { ProjectTechLibrary } from "./project-tech-library";
import { ProjectGalleryView } from "./project-gallery-view";
import { ProjectAnalyticsView } from "./project-analytics-view";
import { ProjectAiAssistantView } from "./project-ai-assistant-view";
import { ProjectEngineeringView } from "./project-engineering-view";
import { ProjectRecordFormDialog } from "./project-record-form-dialog";
import { ProjectDetailModal } from "./project-detail-modal";

interface ProjectDashboardProps {
  initialViewMode?: ProjectViewType;
}

export function ProjectDashboard({ initialViewMode = "grid" }: ProjectDashboardProps) {
  const [records, setRecords] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalProjects: 0,
    liveDeployments: 0,
    featuredCount: 0,
    repositoriesCount: 0,
    totalTechItems: 0,
    topLanguage: "TypeScript",
  });
  const [analyticsData, setAnalyticsData] = useState({
    categoryChartData: [],
    typeChartData: [],
    statusChartData: [],
    languageChartData: [],
    yearlyChartData: [],
    topTechCloud: [],
    totalProjects: 0,
  });
  const [timelineItems, setTimelineItems] = useState<any[]>([]);
  const [techLibraryData, setTechLibraryData] = useState({
    languages: [],
    frameworks: [],
    databases: [],
    cloudPlatforms: [],
    devopsTools: [],
    aiModels: [],
  });
  const [galleryItems, setGalleryItems] = useState<any[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [activeView, setActiveView] = useState<ProjectViewType>(initialViewMode);

  // Filter States
  const [search, setSearch] = useState("");
  const [projectType, setProjectType] = useState("ALL");
  const [category, setCategory] = useState("ALL");
  const [status, setStatus] = useState("ALL");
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
        projectType: projectType !== "ALL" ? projectType : undefined,
        category: category !== "ALL" ? category : undefined,
        status: status !== "ALL" ? status : undefined,
        isArchived,
        sortBy,
      };

      const [
        resProjects,
        resStats,
        resAnalytics,
        resTimeline,
        resTech,
        resGallery,
      ] = await Promise.all([
        getProjectsAction(queryParams),
        getProjectStatsAction(),
        getProjectAnalyticsAction(),
        getProjectTimelineAction(),
        getTechnologyLibraryAction(),
        getMediaGalleryAction(),
      ]);

      setRecords(resProjects.records || []);
      setStats(resStats);
      setAnalyticsData(resAnalytics as any);
      setTimelineItems(resTimeline || []);
      setTechLibraryData(resTech as any);
      setGalleryItems(resGallery || []);
    } catch (err) {
      console.error("Failed to load projects", err);
    } finally {
      setIsLoading(false);
    }
  }, [search, projectType, category, status, isArchived, sortBy]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleResetFilters = () => {
    setSearch("");
    setProjectType("ALL");
    setCategory("ALL");
    setStatus("ALL");
    setSortBy("newest");
    setIsArchived(false);
  };

  const handleCreateSubmit = async (values: any) => {
    if (selectedForEdit) {
      await updateProjectAction(selectedForEdit.id, values);
    } else {
      await createProjectAction(values);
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
    await duplicateProjectAction(id);
    loadData();
  };

  const handleToggleFeatured = async (id: string) => {
    await toggleFeaturedProjectAction(id);
    loadData();
  };

  const handleTogglePinned = async (id: string) => {
    await togglePinnedProjectAction(id);
    loadData();
  };

  const handleArchive = async (id: string, currentArchived: boolean) => {
    if (currentArchived) {
      await unarchiveProjectAction(id);
    } else {
      await archiveProjectAction(id);
    }
    loadData();
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this project?")) {
      await deleteProjectAction(id);
      loadData();
    }
  };

  const projectOptionsForAi = records.map((r) => ({ id: r.id, name: r.name }));

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Central Software & Research Portfolio Hub"
        title="Projects & Portfolio Hub"
        description="Centralized catalog for software applications, research codebases, academic projects, open-source repos, and verified case studies."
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
              <Plus className="size-4" /> Add Project
            </Button>
          </div>
        }
      />

      {/* Module Quick Filter Pills */}
      <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1">
        {[
          { label: "All Projects", type: "ALL" },
          { label: "Software", type: "SOFTWARE" },
          { label: "Academic", type: "ACADEMIC" },
          { label: "Research", type: "RESEARCH" },
          { label: "Professional", type: "PROFESSIONAL" },
          { label: "Open Source", type: "OPEN_SOURCE" },
          { label: "Client Work", type: "CLIENT" },
        ].map((mod) => (
          <button
            key={mod.type}
            type="button"
            onClick={() => setProjectType(mod.type)}
            className={`text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all ${
              projectType === mod.type
                ? "bg-primary text-primary-foreground border-primary shadow-sm"
                : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
            }`}
          >
            {mod.label}
          </button>
        ))}
      </div>

      <ProjectStats stats={stats} />

      <ProjectFilters
        search={search}
        onSearchChange={setSearch}
        projectType={projectType}
        onProjectTypeChange={setProjectType}
        category={category}
        onCategoryChange={setCategory}
        status={status}
        onStatusChange={setStatus}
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
        <ProjectGridView
          records={records}
          onView={handleViewClick}
          onEdit={handleEditClick}
          onDuplicate={handleDuplicate}
          onToggleFeatured={handleToggleFeatured}
          onTogglePinned={handleTogglePinned}
          onArchive={handleArchive}
          onDelete={handleDelete}
        />
      ) : activeView === "table" ? (
        <ProjectTableView
          records={records}
          onView={handleViewClick}
          onEdit={handleEditClick}
          onDuplicate={handleDuplicate}
          onToggleFeatured={handleToggleFeatured}
          onTogglePinned={handleTogglePinned}
          onArchive={handleArchive}
          onDelete={handleDelete}
        />
      ) : activeView === "portfolio" ? (
        <ProjectPortfolioShowcase records={records} onView={handleViewClick} />
      ) : activeView === "tech" ? (
        <ProjectTechLibrary data={techLibraryData} />
      ) : activeView === "gallery" ? (
        <ProjectGalleryView items={galleryItems} />
      ) : activeView === "timeline" ? (
        <ProjectTimelineView timelineItems={timelineItems} onView={handleViewClick} />
      ) : activeView === "analytics" ? (
        <ProjectAnalyticsView data={analyticsData} />
      ) : activeView === "ai" ? (
        <ProjectAiAssistantView projects={projectOptionsForAi} />
      ) : (
        <ProjectEngineeringView />
      )}

      {/* Form Modal */}
      <ProjectRecordFormDialog
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleCreateSubmit}
        initialData={selectedForEdit}
        title={selectedForEdit ? "Edit Project Details" : "Add New Project"}
      />

      {/* Detail Modal */}
      <ProjectDetailModal
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        record={selectedForDetail}
      />
    </section>
  );
}
