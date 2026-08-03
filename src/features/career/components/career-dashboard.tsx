"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, Sparkles, RefreshCw, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import {
  archiveResumeAction,
  createResumeAction,
  deleteCoverLetterAction,
  deleteExperienceAction,
  deleteReferenceAction,
  deleteResumeAction,
  duplicateResumeAction,
  getCareerAnalyticsAction,
  getCareerStatsAction,
  getCoverLettersAction,
  getExperiencesAction,
  getReferencesAction,
  getResumesAction,
  restoreResumeAction,
  setPrimaryResumeAction,
  unarchiveResumeAction,
  updateResumeAction,
} from "@/features/career/actions/career-actions";
import { CareerStats } from "./career-stats";
import { CareerFilters, CareerViewType } from "./career-filters";
import { CareerResumeGridView } from "./career-resume-grid-view";
import { CareerResumeBuilderView } from "./career-resume-builder-view";
import { CareerCoverLetterView } from "./career-cover-letter-view";
import { CareerExperienceManager } from "./career-experience-manager";
import { CareerReferenceManager } from "./career-reference-manager";
import { CareerAnalyticsView } from "./career-analytics-view";
import { CareerAiAssistantView } from "./career-ai-assistant-view";
import { CareerIntelligenceView } from "./career-intelligence-view";
import { CareerRecordFormDialog } from "./career-record-form-dialog";
import { CareerDetailModal } from "./career-detail-modal";

interface CareerDashboardProps {
  initialViewMode?: CareerViewType;
}

export function CareerDashboard({ initialViewMode = "grid" }: CareerDashboardProps) {
  const [resumes, setResumes] = useState<any[]>([]);
  const [experiences, setExperiences] = useState<any[]>([]);
  const [references, setReferences] = useState<any[]>([]);
  const [coverLetters, setCoverLetters] = useState<any[]>([]);

  const [stats, setStats] = useState({
    totalResumes: 0,
    avgAtsScore: 88,
    totalExperiences: 0,
    totalReferences: 0,
    totalCoverLetters: 0,
    targetCompaniesCount: 0,
  });

  const [analyticsData, setAnalyticsData] = useState({
    typeChartData: [],
    templateChartData: [],
    expTypeChartData: [],
    totalResumes: 0,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [activeView, setActiveView] = useState<CareerViewType>(initialViewMode);

  // Filters
  const [search, setSearch] = useState("");
  const [resumeType, setResumeType] = useState("ALL");
  const [template, setTemplate] = useState("ALL");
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
        resumeType: resumeType !== "ALL" ? resumeType : undefined,
        template: template !== "ALL" ? template : undefined,
        isArchived,
        sortBy,
      };

      const [resResumes, resStats, resAnalytics, resExp, resRef, resCover] = await Promise.all([
        getResumesAction(queryParams),
        getCareerStatsAction(),
        getCareerAnalyticsAction(),
        getExperiencesAction(),
        getReferencesAction(),
        getCoverLettersAction(),
      ]);

      setResumes(resResumes.records || []);
      setStats(resStats);
      setAnalyticsData(resAnalytics as any);
      setExperiences(resExp || []);
      setReferences(resRef || []);
      setCoverLetters(resCover || []);
    } catch (err) {
      console.error("Failed to load career data", err);
    } finally {
      setIsLoading(false);
    }
  }, [search, resumeType, template, isArchived, sortBy]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleResetFilters = () => {
    setSearch("");
    setResumeType("ALL");
    setTemplate("ALL");
    setSortBy("newest");
    setIsArchived(false);
  };

  const handleCreateSubmit = async (values: any) => {
    if (selectedForEdit) {
      await updateResumeAction(selectedForEdit.id, values);
    } else {
      await createResumeAction(values);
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

  const handleDuplicate = async (id: string) => {
    await duplicateResumeAction(id);
    loadData();
  };

  const handleSetPrimary = async (id: string) => {
    await setPrimaryResumeAction(id);
    loadData();
  };

  const handleArchive = async (id: string, currentArchived: boolean) => {
    if (currentArchived) {
      await unarchiveResumeAction(id);
    } else {
      await archiveResumeAction(id);
    }
    loadData();
  };

  const handleDeleteResume = async (id: string) => {
    if (confirm("Are you sure you want to delete this resume?")) {
      await deleteResumeAction(id);
      loadData();
    }
  };

  const handleDeleteExperience = async (id: string) => {
    await deleteExperienceAction(id);
    loadData();
  };

  const handleDeleteReference = async (id: string) => {
    await deleteReferenceAction(id);
    loadData();
  };

  const handleDeleteCoverLetter = async (id: string) => {
    await deleteCoverLetterAction(id);
    loadData();
  };

  const handleExport = (record: any, format: "pdf" | "md" | "json") => {
    const content = record.markdownContent || `# ${record.title}\n\n${record.summary || ""}`;
    const blob = new Blob([content], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${record.title.replace(/\s+/g, "_")}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Multi-Version Career Intelligence & Document Generator"
        title="Career Center & Resume Builder"
        description="Build job-ready ATS resumes, academic CVs, research profiles, cover letters, and references populated automatically from IdentityOS."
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
              <Plus className="size-4" /> Create Resume Version
            </Button>
          </div>
        }
      />

      <CareerStats stats={stats} />

      <CareerFilters
        search={search}
        onSearchChange={setSearch}
        resumeType={resumeType}
        onResumeTypeChange={setResumeType}
        template={template}
        onTemplateChange={setTemplate}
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
        <CareerResumeGridView
          records={resumes}
          onView={handleViewClick}
          onEdit={handleEditClick}
          onDuplicate={handleDuplicate}
          onSetPrimary={handleSetPrimary}
          onArchive={handleArchive}
          onDelete={handleDeleteResume}
          onExport={handleExport}
        />
      ) : activeView === "builder" ? (
        <CareerResumeBuilderView onRefresh={loadData} />
      ) : activeView === "cover" ? (
        <CareerCoverLetterView coverLetters={coverLetters} onRefresh={loadData} onDelete={handleDeleteCoverLetter} />
      ) : activeView === "experience" ? (
        <CareerExperienceManager experiences={experiences} onRefresh={loadData} onDelete={handleDeleteExperience} />
      ) : activeView === "reference" ? (
        <CareerReferenceManager references={references} onRefresh={loadData} onDelete={handleDeleteReference} />
      ) : activeView === "analytics" ? (
        <CareerAnalyticsView data={analyticsData} />
      ) : activeView === "ai" ? (
        <CareerAiAssistantView />
      ) : (
        <CareerIntelligenceView />
      )}

      {/* Form Modal */}
      <CareerRecordFormDialog
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleCreateSubmit}
        initialData={selectedForEdit}
        title={selectedForEdit ? "Edit Resume Version" : "Create New Resume Version"}
      />

      {/* Detail Modal */}
      <CareerDetailModal
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        record={selectedForDetail}
        onExport={handleExport}
      />
    </section>
  );
}
