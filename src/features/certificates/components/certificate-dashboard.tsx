"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, Award, RefreshCw, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { OrganizationManagerDialog } from "@/features/organizations/components/organization-manager-dialog";
import {
  archiveCertificateAction,
  createCertificateAction,
  deleteCertificateAction,
  duplicateCertificateAction,
  getCertificateAnalyticsAction,
  getCertificatesAction,
  getCertificateStatsAction,
  getCertificateTimelineAction,
  unarchiveCertificateAction,
  updateCertificateAction,
} from "@/features/certificates/actions/certificate-actions";
import { CertificateStats } from "./certificate-stats";
import { CertificateFilters, CertificateViewType } from "./certificate-filters";
import { CertificateGridView } from "./certificate-grid-view";
import { CertificateTableView } from "./certificate-table-view";
import { CertificateTimelineView } from "./certificate-timeline-view";
import { CertificateAnalyticsView } from "./certificate-analytics-view";
import { CertificateIntelligenceView } from "./certificate-intelligence-view";
import { CertificateRecordFormDialog } from "./certificate-record-form-dialog";
import { CertificateDetailModal } from "./certificate-detail-modal";

export function CertificateDashboard() {
  const [records, setRecords] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalCertificates: 0,
    activeCertificates: 0,
    expiredCertificates: 0,
    expiringSoon: 0,
    verifiedCertificates: 0,
    totalSkillsVerified: 0,
  });
  const [analyticsData, setAnalyticsData] = useState({
    categoryChartData: [],
    issuerChartData: [],
    totalCertificates: 0,
  });
  const [timelineItems, setTimelineItems] = useState<any[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [activeView, setActiveView] = useState<CertificateViewType>("grid");

  // Filter States
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [issuer, setIssuer] = useState("ALL");
  const [level, setLevel] = useState("ALL");
  const [status, setStatus] = useState("ALL");
  const [verificationStatus, setVerificationStatus] = useState("ALL");
  const [sortBy, setSortBy] = useState("newest");
  const [isArchived, setIsArchived] = useState(false);

  // Modals
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedForEdit, setSelectedForEdit] = useState<any | null>(null);

  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedForDetail, setSelectedForDetail] = useState<any | null>(null);

  const [isOrgManagerOpen, setIsOrgManagerOpen] = useState(false);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      const queryParams: any = {
        search: search || undefined,
        category: category !== "ALL" ? category : undefined,
        issuer: issuer !== "ALL" ? issuer : undefined,
        level: level !== "ALL" ? level : undefined,
        status: status !== "ALL" ? status : undefined,
        verificationStatus: verificationStatus !== "ALL" ? verificationStatus : undefined,
        isArchived,
        sortBy,
      };

      const [certRes, statsRes, analyticsRes, timelineRes] = await Promise.all([
        getCertificatesAction(queryParams),
        getCertificateStatsAction(),
        getCertificateAnalyticsAction(),
        getCertificateTimelineAction(),
      ]);

      setRecords(certRes.records || []);
      setStats(statsRes);
      setAnalyticsData(analyticsRes as any);
      setTimelineItems(timelineRes || []);
    } catch (err) {
      console.error("Failed to load certificate records", err);
    } finally {
      setIsLoading(false);
    }
  }, [search, category, issuer, level, status, verificationStatus, isArchived, sortBy]);

  useEffect(() => {
    loadData();

    window.addEventListener("focus", loadData);
    window.addEventListener("identityos:organization-updated", loadData);
    return () => {
      window.removeEventListener("focus", loadData);
      window.removeEventListener("identityos:organization-updated", loadData);
    };
  }, [loadData]);

  const handleResetFilters = () => {
    setSearch("");
    setCategory("ALL");
    setIssuer("ALL");
    setLevel("ALL");
    setStatus("ALL");
    setVerificationStatus("ALL");
    setSortBy("newest");
    setIsArchived(false);
  };

  const handleCreateSubmit = async (values: any) => {
    if (selectedForEdit) {
      await updateCertificateAction(selectedForEdit.id, values);
    } else {
      await createCertificateAction(values);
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
    await duplicateCertificateAction(id);
    loadData();
  };

  const handleArchive = async (id: string, currentArchived: boolean) => {
    if (currentArchived) {
      await unarchiveCertificateAction(id);
    } else {
      await archiveCertificateAction(id);
    }
    loadData();
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this certificate record?")) {
      await deleteCertificateAction(id);
      loadData();
    }
  };

  return (
    <section className="space-y-6">
      <PageHeader
        title="Certificates"
        description="Verified licenses, courses, and technical certifications."
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsOrgManagerOpen(true)}
              className="h-10 rounded-full px-4 text-xs font-semibold gap-1.5 border-primary/20 text-primary hover:bg-primary/10"
            >
              <Building2 className="size-3.5" /> Organizations
            </Button>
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
              <Plus className="size-4" /> Add Certificate
            </Button>
          </div>
        }
      />

      <CertificateStats stats={stats} />

      <CertificateFilters
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        issuer={issuer}
        onIssuerChange={setIssuer}
        level={level}
        onLevelChange={setLevel}
        status={status}
        onStatusChange={setStatus}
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
        <CertificateGridView
          records={records}
          onView={handleViewClick}
          onEdit={handleEditClick}
          onDuplicate={handleDuplicate}
          onArchive={handleArchive}
          onDelete={handleDelete}
        />
      ) : activeView === "table" ? (
        <CertificateTableView
          records={records}
          onView={handleViewClick}
          onEdit={handleEditClick}
          onDuplicate={handleDuplicate}
          onArchive={handleArchive}
          onDelete={handleDelete}
        />
      ) : activeView === "timeline" ? (
        <CertificateTimelineView timelineItems={timelineItems} onView={handleViewClick} />
      ) : activeView === "analytics" ? (
        <CertificateAnalyticsView data={analyticsData} />
      ) : (
        <CertificateIntelligenceView />
      )}

      {/* Form Modal */}
      <CertificateRecordFormDialog
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleCreateSubmit}
        initialData={selectedForEdit}
        existingRecords={records}
        title={selectedForEdit ? "Edit Certificate Record" : "Add New Professional Certificate"}
      />

      {/* Detail Modal */}
      <CertificateDetailModal
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        record={selectedForDetail}
      />

      {/* Organization Manager Modal */}
      <OrganizationManagerDialog
        isOpen={isOrgManagerOpen}
        onClose={() => setIsOrgManagerOpen(false)}
      />
    </section>
  );
}
