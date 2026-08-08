"use client";

import { useState, useEffect, useTransition } from "react";
import { ScrollText, ShieldCheck, Printer, FileBadge, GraduationCap, Plus, RefreshCw, Trash2, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getUserTranscriptsAction, getAcademicRecordsAction, createAcademicTranscriptAction, deleteAcademicTranscriptAction } from "@/features/academic/actions/academic-actions";
import { AcademicTranscriptGeneratorModal } from "@/features/academic/components/academic-transcript-generator-modal";

export function TranscriptsManagementView() {
  const [isPending, startTransition] = useTransition();
  const [transcripts, setTranscripts] = useState<any[]>([]);
  const [records, setRecords] = useState<any[]>([]);
  const [selectedRecordForPreview, setSelectedRecordForPreview] = useState<any | null>(null);

  const [selectedRecordIdToCreate, setSelectedRecordIdToCreate] = useState<string>("");
  const [transcriptTitle, setTranscriptTitle] = useState("Official Academic Transcript");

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
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2.5">
            <ScrollText className="size-7 text-primary" /> Academic Transcripts
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Generate, verify, and export official transcripts across your academic career.
          </p>
        </div>

        <Button variant="outline" size="sm" onClick={loadData} disabled={isPending} className="h-9 gap-1.5 text-xs">
          <RefreshCw className={`size-3.5 ${isPending ? "animate-spin" : ""}`} /> Refresh
        </Button>
      </div>

      {/* Generator Tool Bar */}
      <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm space-y-3">
        <h3 className="text-sm font-semibold flex items-center gap-2">
          <FileBadge className="size-4 text-primary" /> Generate New Official Transcript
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

          <Button type="submit" size="sm" className="h-9 text-xs font-semibold gap-1.5" disabled={!selectedRecordIdToCreate}>
            <Plus className="size-4" /> Issue & Verify Transcript
          </Button>
        </form>
      </div>

      {/* Existing Transcripts List */}
      <div className="space-y-4">
        <h3 className="text-base font-semibold">Issued Academic Transcripts</h3>

        {transcripts.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
            <ScrollText className="size-8 text-muted-foreground mb-2" />
            <p className="text-sm font-medium">No transcripts issued yet</p>
            <p className="text-xs text-muted-foreground mt-1 max-w-sm">
              Select an academic qualification above to issue an official cryptographic transcript.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {transcripts.map((t) => (
              <div
                key={t.id}
                className="flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-all hover:border-primary/40"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-xs font-bold text-primary uppercase">{t.type}</span>
                    <Badge variant="default" className="bg-emerald-600 text-white flex items-center gap-1 text-[10px]">
                      <ShieldCheck className="size-3" /> {t.verificationStatus}
                    </Badge>
                  </div>

                  <h4 className="text-base font-semibold leading-snug">{t.title}</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {t.academicRecord?.program} — {t.academicRecord?.institution}
                  </p>

                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs rounded-xl bg-muted/40 p-2.5 border border-border/50">
                    <div>
                      <span className="text-muted-foreground text-[10px] block">CGPA</span>
                      <span className="font-bold text-foreground">{t.cgpa ? `${t.cgpa} / ${t.academicRecord?.scale || 4.0}` : "N/A"}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground text-[10px] block">Total Credits</span>
                      <span className="font-bold text-foreground">{t.totalCredits || 0}</span>
                    </div>
                  </div>

                  <p className="text-[11px] font-mono text-muted-foreground mt-2 truncate">
                    Ref ID: {t.verificationId || t.id.substring(0, 8)}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteTranscript(t.id)}
                    className="h-8 text-xs text-destructive hover:text-destructive hover:bg-destructive/10 px-2"
                  >
                    <Trash2 className="size-3.5" />
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedRecordForPreview(t.academicRecord)}
                    className="h-8 text-xs gap-1.5"
                  >
                    <Eye className="size-3.5" /> Preview / Print
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <AcademicTranscriptGeneratorModal
        isOpen={Boolean(selectedRecordForPreview)}
        onClose={() => setSelectedRecordForPreview(null)}
        record={selectedRecordForPreview}
      />
    </div>
  );
}
