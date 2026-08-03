"use client";

import { useState, useEffect, useTransition } from "react";
import { Plus, GraduationCap, RefreshCw, FileBadge, SlidersHorizontal, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AcademicStats } from "./academic-stats";
import { AcademicFilters, AcademicViewType } from "./academic-filters";
import { AcademicGridView } from "./academic-grid-view";
import { AcademicTableView } from "./academic-table-view";
import { AcademicTimelineView } from "./academic-timeline-view";
import { AcademicAnalyticsView } from "./academic-analytics-view";
import { AcademicTranscriptAnalyzerView } from "./academic-transcript-analyzer-view";
import { AcademicRecordFormDialog } from "./academic-record-form-dialog";
import { AcademicRecordDetailModal } from "./academic-record-detail-modal";
import { AcademicTranscriptGeneratorModal } from "./academic-transcript-generator-modal";

import {
  getAcademicRecordsAction,
  getAcademicStatsAction,
  getAcademicTimelineAction,
  getAcademicAnalyticsAction,
  createAcademicRecordAction,
  updateAcademicRecordAction,
  deleteAcademicRecordAction,
  archiveAcademicRecordAction,
  unarchiveAcademicRecordAction,
  duplicateAcademicRecordAction,
  restoreAcademicRecordAction,
} from "../actions/academic-actions";
import { AcademicRecordValues } from "../schemas/academic-schema";

export function AcademicDashboard() {
  const [isPending, startTransition] = useTransition();

  // Data states
  const [records, setRecords] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalDegrees: 0,
    currentEducation: 0,
    graduatedPrograms: 0,
    averageCGPA: 0,
    creditsEarned: 0,
    academicProgress: 0,
  });
  const [timelineItems, setTimelineItems] = useState<any[]>([]);
  const [analyticsData, setAnalyticsData] = useState<any>({
    levelChartData: [],
    cgpaHistory: [],
    creditsChartData: [],
    totalRecords: 0,
  });

  // Filter states
  const [search, setSearch] = useState("");
  const [educationLevel, setEducationLevel] = useState("ALL");
  const [currentStatus, setCurrentStatus] = useState("ALL");
  const [verificationStatus, setVerificationStatus] = useState("ALL");
  const [sortBy, setSortBy] = useState("newest");
  const [isArchived, setIsArchived] = useState(false);
  const [activeView, setActiveView] = useState<AcademicViewType>("grid");

  // Dialog & Modal states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<any | null>(null);

  const [selectedRecordForDetail, setSelectedRecordForDetail] = useState<any | null>(null);
  const [selectedRecordForTranscript, setSelectedRecordForTranscript] = useState<any | null>(null);

  // Fetch data
  const fetchData = async () => {
    startTransition(async () => {
      try {
        const queryParams = {
          search: search || undefined,
          educationLevel: educationLevel !== "ALL" ? (educationLevel as any) : undefined,
          currentStatus: currentStatus !== "ALL" ? (currentStatus as any) : undefined,
          verificationStatus: verificationStatus !== "ALL" ? (verificationStatus as any) : undefined,
          sortBy: sortBy as any,
          isArchived,
        };

        const [recordsRes, statsRes, timelineRes, analyticsRes] = await Promise.all([
          getAcademicRecordsAction(queryParams),
          getAcademicStatsAction(),
          getAcademicTimelineAction(),
          getAcademicAnalyticsAction(),
        ]);

        if (recordsRes?.records) setRecords(recordsRes.records);
        if (statsRes) setStats(statsRes);
        if (timelineRes) setTimelineItems(timelineRes);
        if (analyticsRes) setAnalyticsData(analyticsRes);
      } catch (err) {
        console.error("Failed to fetch academic data:", err);
      }
    });
  };

  useEffect(() => {
    fetchData();
  }, [search, educationLevel, currentStatus, verificationStatus, sortBy, isArchived]);

  const handleResetFilters = () => {
    setSearch("");
    setEducationLevel("ALL");
    setCurrentStatus("ALL");
    setVerificationStatus("ALL");
    setSortBy("newest");
    setIsArchived(false);
  };

  // Actions
  const handleCreateNew = () => {
    setEditingRecord(null);
    setIsFormOpen(true);
  };

  const handleEdit = (record: any) => {
    setEditingRecord(record);
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (values: AcademicRecordValues) => {
    if (editingRecord) {
      await updateAcademicRecordAction(editingRecord.id, values);
    } else {
      await createAcademicRecordAction(values);
    }
    fetchData();
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this academic record?")) {
      await deleteAcademicRecordAction(id);
      fetchData();
    }
  };

  const handleArchive = async (id: string, currentIsArchived: boolean) => {
    if (currentIsArchived) {
      await unarchiveAcademicRecordAction(id);
    } else {
      await archiveAcademicRecordAction(id);
    }
    fetchData();
  };

  const handleDuplicate = async (id: string) => {
    await duplicateAcademicRecordAction(id);
    fetchData();
  };

  const handleViewDetails = (recordOrId: any) => {
    if (typeof recordOrId === "string") {
      const found = records.find((r) => r.id === recordOrId);
      if (found) setSelectedRecordForDetail(found);
    } else {
      setSelectedRecordForDetail(recordOrId);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner / Actions */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2.5">
            <GraduationCap className="size-7 text-primary" /> Academic Module
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Lifetime educational qualifications, verified degrees, transcripts, and achievements.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={fetchData}
            disabled={isPending}
            className="h-10 rounded-full px-4 text-xs font-semibold gap-1.5 border-emerald-800/20 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/10"
          >
            <RefreshCw className={`size-3.5 ${isPending ? "animate-spin" : ""}`} /> Refresh
          </Button>

          <Button
            size="sm"
            onClick={handleCreateNew}
            className="h-10 rounded-full px-5 font-bold text-xs gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm border-0"
          >
            <Plus className="size-4" /> Add Qualification
          </Button>
        </div>
      </div>

      {/* Summary Statistics */}
      <AcademicStats stats={stats} />

      {/* Filter Bar */}
      <AcademicFilters
        search={search}
        onSearchChange={setSearch}
        educationLevel={educationLevel}
        onEducationLevelChange={setEducationLevel}
        currentStatus={currentStatus}
        onCurrentStatusChange={setCurrentStatus}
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

      {/* Dynamic View rendering */}
      {isPending ? (
        <div className="flex h-48 items-center justify-center rounded-2xl border border-border bg-card">
          <RefreshCw className="size-6 animate-spin text-primary" />
        </div>
      ) : (
        <>
          {activeView === "grid" && (
            <AcademicGridView
              records={records}
              onView={handleViewDetails}
              onEdit={handleEdit}
              onDuplicate={handleDuplicate}
              onArchive={handleArchive}
              onDelete={handleDelete}
            />
          )}

          {activeView === "table" && (
            <AcademicTableView
              records={records}
              onView={handleViewDetails}
              onEdit={handleEdit}
              onDuplicate={handleDuplicate}
              onArchive={handleArchive}
              onDelete={handleDelete}
            />
          )}

          {activeView === "timeline" && (
            <AcademicTimelineView
              timelineItems={timelineItems}
              onView={(id) => handleViewDetails(id)}
            />
          )}

          {activeView === "analytics" && <AcademicAnalyticsView data={analyticsData} />}

          {activeView === "analyzer" && <AcademicTranscriptAnalyzerView />}
        </>
      )}

      {/* Form Dialog for Create / Edit */}
      <AcademicRecordFormDialog
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={editingRecord}
        title={editingRecord ? "Edit Academic Qualification" : "Add Academic Qualification"}
      />

      {/* Details View Modal */}
      <AcademicRecordDetailModal
        isOpen={Boolean(selectedRecordForDetail)}
        onClose={() => setSelectedRecordForDetail(null)}
        record={selectedRecordForDetail}
        onOpenTranscriptGenerator={(rec) => {
          setSelectedRecordForDetail(null);
          setSelectedRecordForTranscript(rec);
        }}
      />

      {/* Printable Official Transcript Modal */}
      <AcademicTranscriptGeneratorModal
        isOpen={Boolean(selectedRecordForTranscript)}
        onClose={() => setSelectedRecordForTranscript(null)}
        record={selectedRecordForTranscript}
      />
    </div>
  );
}
