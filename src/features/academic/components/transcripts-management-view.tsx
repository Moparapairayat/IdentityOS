"use client";

import { useState, useEffect, useTransition } from "react";
import {
  ScrollText,
  ShieldCheck,
  FileBadge,
  Plus,
  RefreshCw,
  Trash2,
  Eye,
  BookOpen,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  Sparkles,
  Copy,
  MoreVertical,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import {
  getUserTranscriptsAction,
  getAcademicRecordsAction,
  createAcademicTranscriptAction,
  deleteAcademicTranscriptAction,
} from "@/features/academic/actions/academic-actions";
import { AcademicTranscriptGeneratorModal } from "@/features/academic/components/academic-transcript-generator-modal";
import { TranscriptCourseTable } from "@/features/academic/components/transcript-course-table";
import { TranscriptGradeLegend } from "@/features/academic/components/transcript-grade-legend";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(d?: string | Date | null) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function copyToClipboard(text: string) {
  navigator.clipboard.writeText(text).catch(() => {});
}

// ─── Transcript Card ──────────────────────────────────────────────────────────

function TranscriptCard({
  t,
  onPreview,
  onDelete,
}: {
  t: any;
  onPreview: (record: any) => void;
  onDelete: (id: string) => void;
}) {
  const [tableOpen, setTableOpen] = useState(false);

  const record = t.academicRecord;
  const semesters = record?.semesters ?? [];
  const allCourses = semesters.flatMap((s: any) => s.courses ?? []);
  const totalCredits = allCourses.reduce((s: number, c: any) => s + (c.credit || 0), 0);

  // Detect grade system from educationLevel or country
  const eduLevel: string = record?.educationLevel ?? "";
  const country: string = record?.country ?? "";
  const isUK = country === "United Kingdom" || eduLevel.includes("OTHM") || eduLevel.includes("DIPLOMA");
  const isBD = country === "Bangladesh";
  const defaultGradeSystem = isUK
    ? "othm_uk"
    : isBD
    ? "bd_letter"
    : "us_gpa";

  const isVerified = t.verificationStatus === "VERIFIED";
  const verificationId = t.verificationId ?? t.id?.substring(0, 8) ?? "—";

  return (
    <div className="group rounded-3xl border border-slate-200/80 dark:border-slate-800/70 bg-white/80 dark:bg-slate-900/60 shadow-sm hover:shadow-md hover:border-primary/30 transition-all overflow-hidden">
      {/* ── Card Header ── */}
      <div className="relative p-5 pb-4">
        {/* Watermark */}
        <div className="absolute inset-0 overflow-hidden rounded-t-3xl pointer-events-none">
          <ScrollText className="absolute -right-6 -bottom-4 size-36 opacity-[0.03] text-primary group-hover:scale-105 transition-transform" />
        </div>

        <div className="relative z-10 space-y-3">
          {/* Top row: type badge + verification + menu */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20">
                {t.type?.replace(/_/g, " ")}
              </span>
              {isVerified ? (
                <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                  <ShieldCheck className="size-3" /> Verified
                </span>
              ) : (
                <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-600 border border-amber-500/20">
                  {t.verificationStatus}
                </span>
              )}
            </div>

            <DropdownMenu
              trigger={
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
                >
                  <MoreVertical className="size-4" />
                </Button>
              }
            >
              <DropdownMenuItem onClick={() => onPreview(record)}>
                <Eye className="size-3.5 mr-1.5" /> Preview / Print
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => copyToClipboard(verificationId)}>
                <Copy className="size-3.5 mr-1.5" /> Copy Ref ID
              </DropdownMenuItem>
              <DropdownMenuItem destructive onClick={() => onDelete(t.id)}>
                <Trash2 className="size-3.5 mr-1.5" /> Delete Transcript
              </DropdownMenuItem>
            </DropdownMenu>
          </div>

          {/* Title + institution */}
          <div>
            <h4 className="text-base font-extrabold leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-2">
              {t.title}
            </h4>
            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
              {record?.program} — {record?.institution}
            </p>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-2 rounded-2xl bg-muted/40 border border-border/50 p-2.5">
            <div className="text-center">
              <span className="block text-[10px] text-muted-foreground font-bold uppercase">CGPA</span>
              <span className="block text-sm font-extrabold text-foreground">
                {t.cgpa ? `${t.cgpa}/${record?.scale ?? 4}` : "—"}
              </span>
            </div>
            <div className="text-center border-x border-border/50">
              <span className="block text-[10px] text-muted-foreground font-bold uppercase">Credits</span>
              <span className="block text-sm font-extrabold text-foreground">
                {t.totalCredits ?? totalCredits ?? 0}
              </span>
            </div>
            <div className="text-center">
              <span className="block text-[10px] text-muted-foreground font-bold uppercase">Units</span>
              <span className="block text-sm font-extrabold text-foreground">
                {allCourses.length}
              </span>
            </div>
          </div>

          {/* Ref ID */}
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] text-muted-foreground bg-muted/60 border border-border/60 px-2 py-0.5 rounded-md truncate flex-1">
              Ref: {verificationId}
            </span>
            {t.issueDate && (
              <span className="flex items-center gap-1 text-[10px] text-muted-foreground shrink-0">
                <Calendar className="size-3" /> {formatDate(t.issueDate)}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* ── Toggle Course Table ── */}
      <div className="border-t border-border/60">
        <button
          type="button"
          onClick={() => setTableOpen((p) => !p)}
          className="w-full flex items-center justify-between px-5 py-2.5 text-xs font-bold text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-colors"
        >
          <span className="flex items-center gap-1.5">
            <BookOpen className="size-3.5" />
            {tableOpen ? "Hide" : "Show"} Course Breakdown
            {semesters.length > 0 && (
              <span className="ml-1 px-1.5 py-0.5 rounded-md bg-primary/10 text-primary text-[10px] font-extrabold">
                {semesters.length} sem · {allCourses.length} units
              </span>
            )}
          </span>
          {tableOpen ? (
            <ChevronUp className="size-3.5" />
          ) : (
            <ChevronDown className="size-3.5" />
          )}
        </button>

        {tableOpen && (
          <div className="px-4 pb-4 pt-2 space-y-3 border-t border-border/40 bg-muted/10">
            <TranscriptCourseTable
              semesters={semesters}
              scale={record?.scale ?? 4.0}
              showEcts
              educationLevel={eduLevel}
            />
            <TranscriptGradeLegend
              defaultSystem={defaultGradeSystem as any}
              compact={false}
            />
          </div>
        )}
      </div>

      {/* ── Footer actions ── */}
      <div className="px-5 pb-4 pt-3 border-t border-border/50 flex items-center justify-between gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDelete(t.id)}
          className="h-8 px-2 text-xs text-destructive hover:text-destructive hover:bg-destructive/10 cursor-pointer"
        >
          <Trash2 className="size-3.5" />
        </Button>

        <Button
          size="sm"
          onClick={() => onPreview(record)}
          className="h-8 px-3 text-xs font-bold gap-1.5 cursor-pointer"
        >
          <Eye className="size-3.5" /> Preview / Print
        </Button>
      </div>
    </div>
  );
}

// ─── Main View ────────────────────────────────────────────────────────────────

export function TranscriptsManagementView() {
  const [isPending, startTransition] = useTransition();
  const [transcripts, setTranscripts] = useState<any[]>([]);
  const [records, setRecords] = useState<any[]>([]);
  const [selectedRecordForPreview, setSelectedRecordForPreview] = useState<any | null>(null);
  const [selectedRecordIdToCreate, setSelectedRecordIdToCreate] = useState<string>("");
  const [transcriptTitle, setTranscriptTitle] = useState("Official Academic Transcript");
  const [formOpen, setFormOpen] = useState(false);

  const loadData = () => {
    startTransition(async () => {
      try {
        const [tList, rList] = await Promise.all([
          getUserTranscriptsAction(),
          getAcademicRecordsAction({ limit: 100 }),
        ]);
        if (tList) setTranscripts(tList);
        if (rList?.records) setRecords(rList.records);
      } catch (err) {
        console.error("Failed to load transcripts data", err);
      }
    });
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleGenerateNewTranscript = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRecordIdToCreate) return;

    await createAcademicTranscriptAction(selectedRecordIdToCreate, {
      title: transcriptTitle,
      type: "CUMULATIVE",
      failedCoursesCount: 0,
      verificationStatus: "VERIFIED",
      isArchived: false,
    });

    setSelectedRecordIdToCreate("");
    setTranscriptTitle("Official Academic Transcript");
    setFormOpen(false);
    loadData();
  };

  const handleDeleteTranscript = async (id: string) => {
    if (confirm("Are you sure you want to delete this transcript?")) {
      await deleteAcademicTranscriptAction(id);
      loadData();
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* ── Page Header ── */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2.5">
            <ScrollText className="size-7 text-primary" /> Academic Transcripts
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Generate, verify, and export official transcripts across your academic career.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={loadData}
            disabled={isPending}
            className="h-9 gap-1.5 text-xs cursor-pointer"
          >
            <RefreshCw className={`size-3.5 ${isPending ? "animate-spin" : ""}`} /> Refresh
          </Button>
          <Button
            size="sm"
            onClick={() => setFormOpen((p) => !p)}
            className="h-9 gap-1.5 text-xs font-semibold cursor-pointer"
          >
            <Plus className="size-4" /> Issue Transcript
          </Button>
        </div>
      </div>

      {/* ── Generator Form (Collapsible) ── */}
      {formOpen && (
        <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5 shadow-sm space-y-3">
          <h3 className="text-sm font-semibold flex items-center gap-2">
            <FileBadge className="size-4 text-primary" /> Issue New Official Transcript
          </h3>

          <form onSubmit={handleGenerateNewTranscript} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <select
              value={selectedRecordIdToCreate}
              onChange={(e) => setSelectedRecordIdToCreate(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium focus:ring-1 focus:ring-primary"
              required
            >
              <option value="">Select Qualification Record...</option>
              {records.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.program} — {r.institution} ({r.educationLevel})
                </option>
              ))}
            </select>

            <input
              type="text"
              placeholder="Transcript Title (e.g. Official Cumulative Transcript)"
              value={transcriptTitle}
              onChange={(e) => setTranscriptTitle(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium focus:ring-1 focus:ring-primary"
              required
            />

            <Button
              type="submit"
              size="sm"
              className="h-9 text-xs font-semibold gap-1.5 cursor-pointer"
              disabled={!selectedRecordIdToCreate}
            >
              <Sparkles className="size-4" /> Issue & Verify
            </Button>
          </form>
        </div>
      )}

      {/* ── Transcripts Grid ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold flex items-center gap-2">
            <GraduationCap className="size-4 text-primary" />
            Issued Academic Transcripts
            {transcripts.length > 0 && (
              <Badge variant="outline" className="font-mono text-[10px]">
                {transcripts.length}
              </Badge>
            )}
          </h3>
        </div>

        {transcripts.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border p-14 text-center bg-card/60">
            <div className="size-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-3">
              <ScrollText className="size-7" />
            </div>
            <h3 className="text-sm font-bold text-foreground">No transcripts issued yet</h3>
            <p className="text-xs text-muted-foreground mt-1 max-w-sm">
              Issue your first official transcript by clicking{" "}
              <button
                type="button"
                className="font-bold text-primary underline underline-offset-2"
                onClick={() => setFormOpen(true)}
              >
                Issue Transcript
              </button>{" "}
              above.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {transcripts.map((t) => (
              <TranscriptCard
                key={t.id}
                t={t}
                onPreview={setSelectedRecordForPreview}
                onDelete={handleDeleteTranscript}
              />
            ))}
          </div>
        )}
      </div>

      {/* ── Transcript Generator Modal ── */}
      <AcademicTranscriptGeneratorModal
        isOpen={Boolean(selectedRecordForPreview)}
        onClose={() => setSelectedRecordForPreview(null)}
        record={selectedRecordForPreview}
      />
    </div>
  );
}
