"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, BriefcaseBusiness, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import {
  archiveProfileAction,
  createProfileAction,
  deleteProfileAction,
  duplicateProfileAction,
  getProfileAnalyticsAction,
  getProfilesAction,
  getProfileStatsAction,
  reorderProfilesAction,
  restoreProfileAction,
  toggleFavoriteProfileAction,
  toggleFeaturedProfileAction,
  togglePinnedProfileAction,
  unarchiveProfileAction,
  updateProfileAction,
  updateVerificationStatusAction,
} from "@/features/professional/actions/professional-actions";
import { ProfessionalStats } from "./professional-stats";
import { ProfessionalFilters, ProfessionalViewType } from "./professional-filters";
import { ProfessionalGridView } from "./professional-grid-view";
import { ProfessionalTableView } from "./professional-table-view";
import { ProfessionalLinkManager } from "./professional-link-manager";
import { ProfessionalVerificationCenter } from "./professional-verification-center";
import { ProfessionalAnalyticsView } from "./professional-analytics-view";
import { ProfessionalAiAssistantView } from "./professional-ai-assistant-view";
import { ProfessionalIdentityView } from "./professional-identity-view";
import { ProfessionalRecordFormDialog } from "./professional-record-form-dialog";
import { ProfessionalDetailModal } from "./professional-detail-modal";

interface ProfessionalDashboardProps {
  initialViewMode?: ProfessionalViewType;
}

export function ProfessionalDashboard({ initialViewMode = "grid" }: ProfessionalDashboardProps) {
  const [records, setRecords] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalProfiles: 0,
    verifiedCount: 0,
    featuredCount: 0,
    devProfilesCount: 0,
    researchProfilesCount: 0,
    totalFollowers: 0,
    totalStars: 0,
    healthScore: 85,
  });
  const [analyticsData, setAnalyticsData] = useState({
    platformChartData: [],
    groupChartData: [],
    verificationChartData: [],
    totalSkillsCount: 0,
    totalProfiles: 0,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [activeView, setActiveView] = useState<ProfessionalViewType>(initialViewMode);

  // Filters
  const [search, setSearch] = useState("");
  const [platform, setPlatform] = useState("ALL");
  const [group, setGroup] = useState("ALL");
  const [verificationStatus, setVerificationStatus] = useState("ALL");
  const [sortBy, setSortBy] = useState("order");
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
        platform: platform !== "ALL" ? platform : undefined,
        group: group !== "ALL" ? group : undefined,
        verificationStatus: verificationStatus !== "ALL" ? verificationStatus : undefined,
        isArchived,
        sortBy,
      };

      const [resProfiles, resStats, resAnalytics] = await Promise.all([
        getProfilesAction(queryParams),
        getProfileStatsAction(),
        getProfileAnalyticsAction(),
      ]);

      setRecords(resProfiles.records || []);
      setStats(resStats);
      setAnalyticsData(resAnalytics as any);
    } catch (err) {
      console.error("Failed to load professional profiles", err);
    } finally {
      setIsLoading(false);
    }
  }, [search, platform, group, verificationStatus, isArchived, sortBy]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleResetFilters = () => {
    setSearch("");
    setPlatform("ALL");
    setGroup("ALL");
    setVerificationStatus("ALL");
    setSortBy("order");
    setIsArchived(false);
  };

  const handleCreateSubmit = async (values: any) => {
    if (selectedForEdit) {
      await updateProfileAction(selectedForEdit.id, values);
    } else {
      await createProfileAction(values);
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
    await duplicateProfileAction(id);
    loadData();
  };

  const handleTogglePinned = async (id: string) => {
    await togglePinnedProfileAction(id);
    loadData();
  };

  const handleToggleFavorite = async (id: string) => {
    await toggleFavoriteProfileAction(id);
    loadData();
  };

  const handleToggleFeatured = async (id: string) => {
    await toggleFeaturedProfileAction(id);
    loadData();
  };

  const handleArchive = async (id: string, currentArchived: boolean) => {
    if (currentArchived) {
      await unarchiveProfileAction(id);
    } else {
      await archiveProfileAction(id);
    }
    loadData();
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this profile?")) {
      await deleteProfileAction(id);
      loadData();
    }
  };

  const handleReorder = async (items: { id: string; sortOrder: number }[]) => {
    await reorderProfilesAction(items);
    loadData();
  };

  const handleVerify = async (id: string, status: any, badge?: string) => {
    await updateVerificationStatusAction(id, status, badge);
    loadData();
  };

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Centralized Digital Footprint & Online Presence"
        title="Professional Profiles & Digital Identity Hub"
        description="Unified management hub for developer accounts, research profiles, social networks, personal portfolios, and verified digital identity claims."
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => loadData()} disabled={isLoading}>
              <RefreshCw className={`size-4 ${isLoading ? "animate-spin" : ""}`} />
            </Button>
            <Button onClick={handleAddClick} size="sm" className="gap-1.5 font-semibold">
              <Plus className="size-4" /> Add Profile Link
            </Button>
          </div>
        }
      />

      {/* Module Group Pills */}
      <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1">
        {[
          { label: "All Profiles", group: "ALL" },
          { label: "Development", group: "DEVELOPMENT" },
          { label: "Research", group: "RESEARCH" },
          { label: "Design & UX", group: "DESIGN" },
          { label: "Learning", group: "LEARNING" },
          { label: "Community", group: "COMMUNITY" },
          { label: "Career & Resume", group: "CAREER" },
        ].map((mod) => (
          <button
            key={mod.group}
            type="button"
            onClick={() => setGroup(mod.group)}
            className={`text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all ${
              group === mod.group
                ? "bg-primary text-primary-foreground border-primary shadow-sm"
                : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
            }`}
          >
            {mod.label}
          </button>
        ))}
      </div>

      <ProfessionalStats stats={stats} />

      <ProfessionalFilters
        search={search}
        onSearchChange={setSearch}
        platform={platform}
        onPlatformChange={setPlatform}
        group={group}
        onGroupChange={setGroup}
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
        <ProfessionalGridView
          records={records}
          onView={handleViewClick}
          onEdit={handleEditClick}
          onDuplicate={handleDuplicate}
          onTogglePinned={handleTogglePinned}
          onToggleFavorite={handleToggleFavorite}
          onToggleFeatured={handleToggleFeatured}
          onArchive={handleArchive}
          onDelete={handleDelete}
        />
      ) : activeView === "table" ? (
        <ProfessionalTableView
          records={records}
          onView={handleViewClick}
          onEdit={handleEditClick}
          onDuplicate={handleDuplicate}
          onTogglePinned={handleTogglePinned}
          onToggleFavorite={handleToggleFavorite}
          onToggleFeatured={handleToggleFeatured}
          onArchive={handleArchive}
          onDelete={handleDelete}
        />
      ) : activeView === "links" ? (
        <ProfessionalLinkManager
          records={records}
          onReorder={handleReorder}
          onTogglePinned={handleTogglePinned}
          onToggleFavorite={handleToggleFavorite}
        />
      ) : activeView === "verification" ? (
        <ProfessionalVerificationCenter records={records} onVerify={handleVerify} />
      ) : activeView === "analytics" ? (
        <ProfessionalAnalyticsView data={analyticsData} />
      ) : activeView === "ai" ? (
        <ProfessionalAiAssistantView />
      ) : (
        <ProfessionalIdentityView />
      )}

      {/* Form Modal */}
      <ProfessionalRecordFormDialog
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleCreateSubmit}
        initialData={selectedForEdit}
        title={selectedForEdit ? "Edit Profile Link" : "Add Professional Profile"}
      />

      {/* Detail Modal */}
      <ProfessionalDetailModal
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        record={selectedForDetail}
      />
    </section>
  );
}
