"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, Sparkles, RefreshCw, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import {
  archiveShareLinkAction,
  createShareLinkAction,
  deleteShareLinkAction,
  deleteSharePackageAction,
  getAccessLogsAction,
  getShareAnalyticsAction,
  getShareLinkByIdAction,
  getShareLinksAction,
  getSharePackagesAction,
  getShareStatsAction,
  revokeShareLinkAction,
  unarchiveShareLinkAction,
  updateShareLinkAction,
} from "@/features/share/actions/share-actions";
import { ShareStats } from "./share-stats";
import { ShareFilters, ShareViewType } from "./share-filters";
import { ShareLinkGridView } from "./share-link-grid-view";
import { SharePackageBuilderView } from "./share-package-builder-view";
import { ShareQrView } from "./share-qr-view";
import { ShareAccessLogsView } from "./share-access-logs-view";
import { ShareAnalyticsView } from "./share-analytics-view";
import { ShareAiAssistantView } from "./share-ai-assistant-view";
import { ShareRecordFormDialog } from "./share-record-form-dialog";

interface ShareDashboardProps {
  initialViewMode?: ShareViewType;
}

export function ShareDashboard({ initialViewMode = "grid text" as any }: ShareDashboardProps) {
  const [links, setLinks] = useState<any[]>([]);
  const [packages, setPackages] = useState<any[]>([]);
  const [accessLogs, setAccessLogs] = useState<any[]>([]);

  const [stats, setStats] = useState({
    activeLinks: 0,
    totalLinks: 0,
    totalViews: 0,
    passwordProtectedCount: 0,
    totalPackages: 0,
    totalLogsCount: 0,
  });

  const [analyticsData, setAnalyticsData] = useState({
    recipientChartData: [],
    countryChartData: [],
    eventChartData: [],
    totalLinks: 0,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [activeView, setActiveView] = useState<ShareViewType>("grid");

  // Filters
  const [search, setSearch] = useState("");
  const [recipientType, setRecipientType] = useState("ALL");
  const [permissionType, setPermissionType] = useState("ALL");
  const [sortBy, setSortBy] = useState("newest");
  const [isArchived, setIsArchived] = useState(false);

  // Modals
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedForEdit, setSelectedForEdit] = useState<any | null>(null);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      const queryParams: any = {
        search: search || undefined,
        recipientType: recipientType !== "ALL" ? recipientType : undefined,
        permissionType: permissionType !== "ALL" ? permissionType : undefined,
        isArchived,
        sortBy,
      };

      const [resLinks, resStats, resAnalytics, resPackages, resLogs] = await Promise.all([
        getShareLinksAction(queryParams),
        getShareStatsAction(),
        getShareAnalyticsAction(),
        getSharePackagesAction(),
        getAccessLogsAction(),
      ]);

      setLinks(resLinks.records || []);
      setStats(resStats);
      setAnalyticsData(resAnalytics as any);
      setPackages(resPackages || []);
      setAccessLogs(resLogs || []);
    } catch (err) {
      console.error("Failed to load share data", err);
    } finally {
      setIsLoading(false);
    }
  }, [search, recipientType, permissionType, isArchived, sortBy]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleResetFilters = () => {
    setSearch("");
    setRecipientType("ALL");
    setPermissionType("ALL");
    setSortBy("newest");
    setIsArchived(false);
  };

  const handleCreateSubmit = async (values: any) => {
    if (selectedForEdit) {
      await updateShareLinkAction(selectedForEdit.id, values);
    } else {
      await createShareLinkAction(values);
    }
    loadData();
  };

  const handleAddClick = () => {
    setSelectedForEdit(null);
    setIsFormOpen(true);
  };

  const handleViewClick = (record: any) => {
    window.open(`/access/${record.token}`, "_blank");
  };

  const handleRevoke = async (id: string) => {
    if (confirm("Are you sure you want to revoke this share link immediately?")) {
      await revokeShareLinkAction(id);
      loadData();
    }
  };

  const handleArchive = async (id: string, currentArchived: boolean) => {
    if (currentArchived) {
      await unarchiveShareLinkAction(id);
    } else {
      await archiveShareLinkAction(id);
    }
    loadData();
  };

  const handleDeleteLink = async (id: string) => {
    if (confirm("Are you sure you want to delete this share link?")) {
      await deleteShareLinkAction(id);
      loadData();
    }
  };

  const handleDeletePackage = async (id: string) => {
    await deleteSharePackageAction(id);
    loadData();
  };

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Permission-Based Access & Privacy Protection Engine"
        title="Share Center & Access Control"
        description="Share targeted identity evidence packages with employers, universities, and reviewers using password PINs, QR codes, and real-time audit logs."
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
              <Plus className="size-4" /> Create Share Link
            </Button>
          </div>
        }
      />

      <ShareStats stats={stats} />

      <ShareFilters
        search={search}
        onSearchChange={setSearch}
        recipientType={recipientType}
        onRecipientTypeChange={setRecipientType}
        permissionType={permissionType}
        onPermissionTypeChange={setPermissionType}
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
        <ShareLinkGridView
          records={links}
          onView={handleViewClick}
          onRevoke={handleRevoke}
          onArchive={handleArchive}
          onDelete={handleDeleteLink}
        />
      ) : activeView === "package" ? (
        <SharePackageBuilderView packages={packages} onRefresh={loadData} onDelete={handleDeletePackage} />
      ) : activeView === "qr" ? (
        <ShareQrView records={links} />
      ) : activeView === "logs" ? (
        <ShareAccessLogsView logs={accessLogs} />
      ) : activeView === "analytics" ? (
        <ShareAnalyticsView data={analyticsData} />
      ) : (
        <ShareAiAssistantView />
      )}

      {/* Form Modal */}
      <ShareRecordFormDialog
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleCreateSubmit}
        initialData={selectedForEdit}
        title={selectedForEdit ? "Edit Share Link Settings" : "Generate Secure Share Link"}
      />
    </section>
  );
}
