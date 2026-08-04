"use client";

import { useState, useRef } from "react";
import {
  GraduationCap,
  Globe,
  Calendar,
  ShieldCheck,
  ShieldAlert,
  FileText,
  Download,
  ExternalLink,
  BookOpen,
  Award,
  Building,
  ScrollText,
  Printer,
  Upload,
  CheckCircle2,
  FileBadge,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface AcademicRecordDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: any | null;
  onOpenTranscriptGenerator?: (record: any) => void;
}

export function AcademicRecordDetailModal({
  isOpen,
  onClose,
  record,
  onOpenTranscriptGenerator,
}: AcademicRecordDetailModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [localAttachments, setLocalAttachments] = useState<any[]>([]);
  const [uploadedScan, setUploadedScan] = useState<{
    fileName: string;
    fileUrl: string;
    fileSize: string;
  } | null>(null);

  if (!record) return null;

  const startYear = new Date(record.startDate).getFullYear();
  const endYear = record.endDate
    ? new Date(record.endDate).getFullYear()
    : record.currentStatus === "ENROLLED"
    ? "Present"
    : "N/A";

  const allAttachments = [
    ...(record.attachments || []),
    ...localAttachments,
    ...(uploadedScan
      ? [
          {
            id: "scan-uploaded",
            title: `Scanned Transcript (${uploadedScan.fileName})`,
            category: "TRANSCRIPT_PDF",
            fileUrl: uploadedScan.fileUrl,
            fileName: uploadedScan.fileName,
            fileType: "application/pdf",
            fileSize: uploadedScan.fileSize,
          },
        ]
      : []),
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const fakeUrl = URL.createObjectURL(file);
      const sizeMb = (file.size / (1024 * 1024)).toFixed(2) + " MB";
      setUploadedScan({
        fileName: file.name,
        fileUrl: fakeUrl,
        fileSize: sizeMb,
      });
    }
  };

  const handlePrintDocument = (fileUrl?: string) => {
    if (fileUrl) {
      const printWindow = window.open(fileUrl, "_blank");
      if (printWindow) {
        printWindow.focus();
        printWindow.print();
      }
    } else {
      window.print();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 shadow-2xl space-y-6">
        <DialogHeader className="border-b border-slate-200/80 dark:border-slate-800/80 pb-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-lg border border-emerald-500/20">
                {record.institutionLogo ? (
                  <img
                    src={record.institutionLogo}
                    alt={record.institution}
                    className="size-14 rounded-2xl object-cover"
                  />
                ) : (
                  <GraduationCap className="size-8" />
                )}
              </div>
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block">
                  {record.educationLevel.replace(/_/g, " ")}
                </span>
                <DialogTitle className="text-xl font-extrabold text-slate-900 dark:text-slate-100 leading-tight">
                  {record.program}
                </DialogTitle>
                <p className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5 mt-0.5">
                  <Building className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                  {record.institution}, {record.country}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-end gap-1.5 shrink-0">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                {record.currentStatus.replace(/_/g, " ")}
              </span>
              {record.verificationStatus === "VERIFIED" ? (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                  <ShieldCheck className="size-3 text-emerald-500" /> Verified
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-600 border border-amber-500/20 flex items-center gap-1">
                  <ShieldAlert className="size-3" /> {record.verificationStatus}
                </span>
              )}
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 p-4 border border-slate-200/80 dark:border-slate-800/80">
            <div>
              <p className="text-[11px] text-muted-foreground font-semibold">Cumulative GPA</p>
              <p className="text-lg font-extrabold text-emerald-700 dark:text-emerald-400 mt-0.5">
                {record.cgpa !== null && record.cgpa !== undefined
                  ? `${record.cgpa} / ${record.scale || 4.0}`
                  : "N/A"}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-muted-foreground font-semibold">Total Credits</p>
              <p className="text-lg font-extrabold text-slate-900 dark:text-slate-100 mt-0.5">
                {record.credits || "N/A"}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-muted-foreground font-semibold">Timeline</p>
              <p className="text-lg font-extrabold text-slate-900 dark:text-slate-100 mt-0.5">
                {startYear} - {endYear}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-muted-foreground font-semibold">Student ID</p>
              <p className="text-lg font-mono font-extrabold text-slate-900 dark:text-slate-100 mt-0.5 truncate">
                {record.studentId || "N/A"}
              </p>
            </div>
          </div>

          {/* Scanned & Digital Transcript Documents Section */}
          <div className="rounded-3xl border border-emerald-500/30 bg-emerald-500/5 p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-500/20 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="size-9 rounded-2xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-bold">
                  <FileBadge className="size-4.5" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                    Scanned Copy & Official Transcript
                  </h4>
                  <p className="text-[11px] text-muted-foreground">
                    Attached digital PDF copy, upload scanned transcript, download or print
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept=".pdf,image/*"
                  className="hidden"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  className="h-8 px-3 rounded-xl text-xs font-bold gap-1.5 border-emerald-500/30 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/10 cursor-pointer"
                >
                  <Upload className="size-3.5" /> Upload Scan Copy
                </Button>

                {onOpenTranscriptGenerator && (
                  <Button
                    size="sm"
                    onClick={() => onOpenTranscriptGenerator(record)}
                    className="h-8 px-3 rounded-xl text-xs font-bold gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white shadow-2xs cursor-pointer"
                  >
                    <FileText className="size-3.5" /> Generate Transcript PDF
                  </Button>
                )}
              </div>
            </div>

            {/* Document Attachments List */}
            {allAttachments.length > 0 ? (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {allAttachments.map((att: any, attIdx: number) => (
                  <div
                    key={att.id || attIdx}
                    className="flex items-center justify-between rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/60 p-3.5 text-xs shadow-2xs"
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <div className="size-8 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 font-bold">
                        <FileText className="size-4" />
                      </div>
                      <div className="truncate">
                        <p className="font-extrabold text-slate-900 dark:text-slate-100 truncate">{att.title}</p>
                        <p className="text-[10px] text-muted-foreground uppercase font-mono">
                          {att.category.replace(/_/g, " ")} {att.fileSize ? `• ${att.fileSize}` : ""}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0 ml-2">
                      <a
                        href={att.fileUrl}
                        download={att.fileName || "Transcript_Scan.pdf"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/10 transition-colors"
                        title="Download Copy"
                      >
                        <Download className="size-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => handlePrintDocument(att.fileUrl)}
                        className="p-1.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                        title="Print Document"
                      >
                        <Printer className="size-4" />
                      </button>
                      <a
                        href={att.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        title="Open Full View"
                      >
                        <ExternalLink className="size-4" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-between rounded-2xl border border-dashed border-emerald-500/30 p-4 bg-white/40 dark:bg-slate-900/40 text-xs">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <FileText className="size-4 text-emerald-600" />
                  <span>No scanned transcript copy attached yet. Click "Upload Scan Copy" to attach your official PDF or image.</span>
                </div>
              </div>
            )}
          </div>

          {/* Program & Academic Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 p-4 bg-white/80 dark:bg-slate-900/60 shadow-2xs">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <BookOpen className="size-3.5 text-emerald-600 dark:text-emerald-400" /> Specialization Details
              </h4>
              <div className="text-xs space-y-1.5 font-medium">
                {record.major && (
                  <p>
                    <span className="font-bold text-slate-900 dark:text-slate-100">Major:</span> {record.major}
                  </p>
                )}
                {record.minor && (
                  <p>
                    <span className="font-bold text-slate-900 dark:text-slate-100">Minor:</span> {record.minor}
                  </p>
                )}
                {record.department && (
                  <p>
                    <span className="font-bold text-slate-900 dark:text-slate-100">Department:</span>{" "}
                    {record.department}
                  </p>
                )}
                {record.faculty && (
                  <p>
                    <span className="font-bold text-slate-900 dark:text-slate-100">Faculty:</span> {record.faculty}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 p-4 bg-white/80 dark:bg-slate-900/60 shadow-2xs">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Globe className="size-3.5 text-emerald-600 dark:text-emerald-400" /> Metadata & Verification
              </h4>
              <div className="text-xs space-y-1.5 font-medium">
                <p>
                  <span className="font-bold text-slate-900 dark:text-slate-100">Language:</span>{" "}
                  {record.language || "English"}
                </p>
                {record.advisor && (
                  <p>
                    <span className="font-bold text-slate-900 dark:text-slate-100">Advisor:</span> {record.advisor}
                  </p>
                )}
                {record.registrationNumber && (
                  <p>
                    <span className="font-bold text-slate-900 dark:text-slate-100">Registration ID:</span>{" "}
                    {record.registrationNumber}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Semesters & Courses Breakdown */}
          {record.semesters && record.semesters.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <ScrollText className="size-3.5 text-emerald-600 dark:text-emerald-400" /> Semester & Course Results (
                {record.semesters.length})
              </h4>

              <div className="space-y-3">
                {record.semesters.map((sem: any, index: number) => (
                  <div
                    key={sem.id || index}
                    className="rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/60 p-4 space-y-2.5 shadow-2xs"
                  >
                    <div className="flex items-center justify-between text-xs font-bold border-b border-slate-200/60 dark:border-slate-800/60 pb-2">
                      <span className="text-slate-900 dark:text-slate-100">
                        {sem.semesterName} ({sem.academicYear})
                      </span>
                      <span className="text-emerald-700 dark:text-emerald-400 font-mono font-extrabold">
                        Semester CGPA: {sem.cgpa ? sem.cgpa : "N/A"}
                      </span>
                    </div>

                    {sem.courses && sem.courses.length > 0 ? (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs font-medium">
                          <thead className="text-slate-500 border-b border-slate-200/40 text-[10px] font-black uppercase">
                            <tr>
                              <th className="py-1.5">Code</th>
                              <th className="py-1.5">Course Title</th>
                              <th className="py-1.5">Credits</th>
                              <th className="py-1.5">Grade</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200/30 dark:divide-slate-800/30">
                            {sem.courses.map((c: any, cIdx: number) => (
                              <tr key={c.id || cIdx}>
                                <td className="py-1.5 font-mono font-bold">{c.courseCode}</td>
                                <td className="py-1.5">{c.courseName}</td>
                                <td className="py-1.5">{c.credit}</td>
                                <td className="py-1.5 font-extrabold text-emerald-600 dark:text-emerald-400">{c.grade}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <p className="text-[11px] text-muted-foreground italic">
                        No individual course items recorded
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
