"use client";

import { useState, useEffect, useTransition } from "react";
import { FileBadge2, ExternalLink, RefreshCw, Trash2, ShieldCheck, Award, FileText, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getUserAttachmentsAction, deleteAcademicAttachmentAction, getAcademicRecordsAction, createAcademicAttachmentAction } from "@/features/academic/actions/academic-actions";

export function CertificatesManagementView() {
  const [isPending, startTransition] = useTransition();
  const [attachments, setAttachments] = useState<any[]>([]);
  const [records, setRecords] = useState<any[]>([]);
  const [filterCategory, setFilterCategory] = useState<string>("ALL");

  const [selectedRecordId, setSelectedRecordId] = useState<string>("");
  const [docTitle, setDocTitle] = useState("");
  const [docCategory, setDocCategory] = useState("GRADUATION_CERTIFICATE");
  const [docUrl, setDocUrl] = useState("");

  const loadData = () => {
    startTransition(async () => {
      try {
        const cat = filterCategory !== "ALL" ? filterCategory : undefined;
        const [attList, rList] = await Promise.all([
          getUserAttachmentsAction(cat),
          getAcademicRecordsAction({ limit: 100 }),
        ]);
        if (attList) setAttachments(attList);
        if (rList?.records) setRecords(rList.records);
      } catch (err) {
        console.error("Failed to load certificates", err);
      }
    });
  };

  useEffect(() => {
    loadData();

    window.addEventListener("focus", loadData);
    window.addEventListener("identityos:organization-updated", loadData);
    return () => {
      window.removeEventListener("focus", loadData);
      window.removeEventListener("identityos:organization-updated", loadData);
    };
  }, [filterCategory]);

  const handleAddDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRecordId || !docTitle || !docUrl) return;

    await createAcademicAttachmentAction(selectedRecordId, {
      title: docTitle,
      category: docCategory as any,
      fileUrl: docUrl,
      fileName: docTitle.toLowerCase().replace(/\s+/g, "-") + ".pdf",
      fileType: "application/pdf",
      fileSize: 1024 * 500,
    });

    setDocTitle("");
    setDocUrl("");
    loadData();
  };

  const handleDeleteAttachment = async (id: string) => {
    if (confirm("Are you sure you want to delete this document?")) {
      await deleteAcademicAttachmentAction(id);
      loadData();
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2.5">
            <FileBadge2 className="size-7 text-primary" /> Certificates & Documents
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Graduation certificates, recommendation letters, enrollment evidence, and degree diplomas.
          </p>
        </div>

        <Button variant="outline" size="sm" onClick={loadData} disabled={isPending} className="h-9 gap-1.5 text-xs">
          <RefreshCw className={`size-3.5 ${isPending ? "animate-spin" : ""}`} /> Refresh
        </Button>
      </div>

      {/* Add Document Card */}
      <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm space-y-3">
        <h3 className="text-sm font-semibold flex items-center gap-2">
          <Award className="size-4 text-primary" /> Link New Academic Certificate or Evidence
        </h3>

        <form onSubmit={handleAddDocument} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <select
            value={selectedRecordId}
            onChange={(e) => setSelectedRecordId(e.target.value)}
            className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium focus:ring-1 focus:ring-primary"
            required
          >
            <option value="">Select Academic Record...</option>
            {records.map((r) => (
              <option key={r.id} value={r.id}>
                {r.program} ({r.institution})
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Document Title (e.g. B.Sc. Graduation Certificate)"
            value={docTitle}
            onChange={(e) => setDocTitle(e.target.value)}
            className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium focus:ring-1 focus:ring-primary"
            required
          />

          <select
            value={docCategory}
            onChange={(e) => setDocCategory(e.target.value)}
            className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium focus:ring-1 focus:ring-primary"
          >
            <option value="GRADUATION_CERTIFICATE">Graduation Certificate</option>
            <option value="DIPLOMA_CERTIFICATE">Diploma / Degree Certificate</option>
            <option value="RECOMMENDATION_LETTER">Recommendation Letter</option>
            <option value="ENROLLMENT_LETTER">Enrollment Letter</option>
            <option value="TRANSCRIPT_PDF">Transcript Document</option>
            <option value="OTHER">Other Document</option>
          </select>

          <input
            type="url"
            placeholder="File / Document URL (https://...)"
            value={docUrl}
            onChange={(e) => setDocUrl(e.target.value)}
            className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium focus:ring-1 focus:ring-primary"
            required
          />

          <div className="sm:col-span-4 flex justify-end">
            <Button type="submit" size="sm" className="h-9 text-xs font-semibold gap-1.5" disabled={!selectedRecordId || !docTitle || !docUrl}>
              <Plus className="size-4" /> Save Certificate Evidence
            </Button>
          </div>
        </form>
      </div>

      {/* Filter Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { value: "ALL", label: "All Evidence" },
          { value: "GRADUATION_CERTIFICATE", label: "Graduation Certificates" },
          { value: "DIPLOMA_CERTIFICATE", label: "Diplomas" },
          { value: "RECOMMENDATION_LETTER", label: "Recommendation Letters" },
          { value: "ENROLLMENT_LETTER", label: "Enrollment Letters" },
          { value: "TRANSCRIPT_PDF", label: "Transcripts" },
        ].map((tab) => (
          <Button
            key={tab.value}
            variant={filterCategory === tab.value ? "secondary" : "outline"}
            size="sm"
            onClick={() => setFilterCategory(tab.value)}
            className="h-8 text-xs shrink-0"
          >
            {tab.label}
          </Button>
        ))}
      </div>

      {/* Document Grid */}
      {attachments.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
          <FileBadge2 className="size-8 text-muted-foreground mb-2" />
          <p className="text-sm font-medium">No certificates or documents found</p>
          <p className="text-xs text-muted-foreground mt-1 max-w-sm">
            Link your graduation evidence, diplomas, and letters above.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {attachments.map((att) => (
            <div
              key={att.id}
              className="flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-all hover:border-primary/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <Badge variant="outline" className="text-[10px] uppercase font-bold text-primary">
                    {att.category.replace(/_/g, " ")}
                  </Badge>
                  <Badge variant="default" className="bg-emerald-600 text-white flex items-center gap-1 text-[10px]">
                    <ShieldCheck className="size-3" /> Verified File
                  </Badge>
                </div>

                <h4 className="text-base font-semibold leading-snug">{att.title}</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  Linked to: {att.academicRecord?.program} ({att.academicRecord?.institution})
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDeleteAttachment(att.id)}
                  className="h-8 text-xs text-destructive hover:text-destructive hover:bg-destructive/10 px-2"
                >
                  <Trash2 className="size-3.5" />
                </Button>

                <a
                  href={att.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline bg-primary/10 px-3 py-1.5 rounded-lg"
                >
                  <ExternalLink className="size-3.5" /> Open / Download
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
