"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, LockKeyhole, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import {
  getVaultDocumentsAction,
  createVaultDocumentAction,
  updateVaultDocumentAction,
  deleteVaultDocumentAction,
  archiveVaultDocumentAction,
  restoreVaultDocumentAction,
  verifyVaultDocumentIntegrityAction,
  getVaultAnalyticsAction,
} from "@/features/vault/actions/vault-actions";
import { VaultStats } from "./vault-stats";
import { VaultFilters, VaultViewType } from "./vault-filters";
import { VaultGridView } from "./vault-grid-view";
import { VaultAnalyticsView } from "./vault-analytics-view";
import { VaultIntelligenceView } from "./vault-intelligence-view";
import { VaultAuditLogView } from "./vault-audit-log-view";
import { VaultRecordFormDialog } from "./vault-record-form-dialog";
import { VaultDetailModal } from "./vault-detail-modal";

export function VaultDashboard() {
  const [documents, setDocuments]       = useState<any[]>([]);
  const [analyticsData, setAnalytics]   = useState<any | null>(null);
  const [isLoading, setIsLoading]       = useState(true);
  const [activeView, setActiveView]     = useState<VaultViewType>("grid");

  // Filter States
  const [search, setSearch]             = useState("");
  const [category, setCategory]         = useState("");
  const [securityLevel, setSecurity]   = useState("");
  const [sortBy, setSortBy]             = useState("newest");
  const [isArchived, setIsArchived]     = useState(false);

  // Modal States
  const [isFormOpen, setIsFormOpen]     = useState(false);
  const [selectedForEdit, setSelectedForEdit] = useState<any | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedForDetail, setSelectedForDetail] = useState<any | null>(null);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [docsRes, analyticsRes] = await Promise.all([
        getVaultDocumentsAction({ search, category, securityLevel, sortBy: sortBy as any, isArchived }),
        getVaultAnalyticsAction(),
      ]);
      setDocuments(docsRes.documents || []);
      setAnalytics(analyticsRes || null);
    } finally {
      setIsLoading(false);
    }
  }, [search, category, securityLevel, sortBy, isArchived]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleResetFilters = () => {
    setSearch("");
    setCategory("");
    setSecurity("");
    setSortBy("newest");
    setIsArchived(false);
  };

  const handleCreateSubmit = async (values: any) => {
    if (selectedForEdit) {
      await updateVaultDocumentAction(selectedForEdit.id, values);
    } else {
      await createVaultDocumentAction(values);
    }
    loadData();
  };

  const handleVerifyIntegrity = async (id: string) => {
    await verifyVaultDocumentIntegrityAction(id);
    loadData();
  };

  const handleArchive = async (id: string) => {
    await archiveVaultDocumentAction(id);
    loadData();
  };

  const handleRestore = async (id: string) => {
    await restoreVaultDocumentAction(id);
    loadData();
  };

  const handleDelete = async (id: string) => {
    await deleteVaultDocumentAction(id);
    loadData();
  };

  const handleEditClick = (doc: any) => {
    setSelectedForEdit(doc);
    setIsFormOpen(true);
  };

  const handleViewClick = (doc: any) => {
    setSelectedForDetail(doc);
    setIsDetailOpen(true);
  };

  const handleOpenNewForm = () => {
    setSelectedForEdit(null);
    setIsFormOpen(true);
  };

  return (
    <section className="space-y-6">
      {/* Page Header */}
      <PageHeader
        eyebrow="Zero Trust Storage & Evidence Registry"
        title="Zero Trust Digital Vault"
        description="Encrypted, auditable, versioned & zero-trust protected digital identity evidence stored directly in Cloudflare R2."
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={loadData}
              disabled={isLoading}
              className="h-10 rounded-full px-4 text-xs font-semibold gap-1.5 border-emerald-800/20 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/10"
            >
              <RefreshCw className={`size-3.5 ${isLoading ? "animate-spin" : ""}`} /> Refresh
            </Button>
            <Button
              size="sm"
              onClick={handleOpenNewForm}
              className="h-10 rounded-full px-5 font-bold text-xs gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm border-0"
            >
              <Plus className="size-4" /> Add Vault Document
            </Button>
          </div>
        }
      />

      {/* Stats Cards */}
      <VaultStats
        stats={{
          totalDocuments: analyticsData?.totalDocuments ?? 0,
          activeDocuments: analyticsData?.activeDocuments ?? 0,
          expiringIn30Days: analyticsData?.expiringIn30Days ?? 0,
          vaultSecurityScore: analyticsData?.vaultSecurityScore ?? 0,
        }}
      />

      {/* Filters & Navigation */}
      <VaultFilters
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        securityLevel={securityLevel}
        onSecurityLevelChange={setSecurity}
        sortBy={sortBy}
        onSortByChange={setSortBy}
        isArchived={isArchived}
        onIsArchivedChange={setIsArchived}
        activeView={activeView}
        onViewChange={setActiveView}
        onResetFilters={handleResetFilters}
      />

      {/* View Switcher Output */}
      {isLoading ? (
        <div className="flex h-48 items-center justify-center rounded-2xl border border-border bg-card">
          <div className="size-8 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
        </div>
      ) : activeView === "grid" ? (
        <VaultGridView
          records={documents}
          onView={handleViewClick}
          onEdit={handleEditClick}
          onVerify={handleVerifyIntegrity}
          onArchive={handleArchive}
          onRestore={handleRestore}
          onDelete={handleDelete}
        />
      ) : activeView === "analytics" ? (
        <VaultAnalyticsView data={analyticsData} />
      ) : activeView === "intelligence" ? (
        <VaultIntelligenceView />
      ) : (
        <VaultAuditLogView />
      )}

      {/* Record Form Modal */}
      <VaultRecordFormDialog
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleCreateSubmit}
        initialData={selectedForEdit}
        title={selectedForEdit ? "Edit Vault Document" : "Add New Vault Document"}
      />

      {/* Detail Inspector Modal */}
      <VaultDetailModal
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        record={selectedForDetail}
        onVerifyIntegrity={handleVerifyIntegrity}
      />
    </section>
  );
}
