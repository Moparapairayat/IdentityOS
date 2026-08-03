"use client";

import { useRef } from "react";
import {
  Printer,
  ShieldCheck,
  GraduationCap,
  Award,
  CheckCircle,
  Building,
  Calendar,
  FileBadge,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface AcademicTranscriptGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: any | null;
}

export function AcademicTranscriptGeneratorModal({
  isOpen,
  onClose,
  record,
}: AcademicTranscriptGeneratorModalProps) {
  const printRef = useRef<HTMLDivElement>(null);

  if (!record) return null;

  const verificationId = `ID-TRANSCRIPT-${record.id.substring(0, 8).toUpperCase()}`;
  const issueDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const handlePrint = () => {
    window.print();
  };

  const startYear = new Date(record.startDate).getFullYear();
  const endYear = record.endDate
    ? new Date(record.endDate).getFullYear()
    : record.currentStatus === "ENROLLED"
    ? "Present"
    : "Graduated";

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl">
        <DialogHeader className="flex flex-row items-center justify-between border-b border-border/60 pb-3">
          <DialogTitle className="text-lg font-bold flex items-center gap-2">
            <FileBadge className="size-5 text-primary" /> Official Academic Transcript Preview
          </DialogTitle>
          <Button size="sm" onClick={handlePrint} className="gap-1.5 text-xs">
            <Printer className="size-3.5" /> Print / Save PDF
          </Button>
        </DialogHeader>

        {/* Printable Paper Document Container */}
        <div
          ref={printRef}
          className="my-4 rounded-xl border border-border bg-card p-8 shadow-sm text-foreground space-y-6 print:p-0 print:border-none print:shadow-none"
        >
          {/* Header */}
          <div className="flex items-start justify-between border-b-2 border-primary/80 pb-6">
            <div>
              <div className="flex items-center gap-3">
                {record.institutionLogo ? (
                  <img
                    src={record.institutionLogo}
                    alt={record.institution}
                    className="size-12 rounded-lg object-cover"
                  />
                ) : (
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <GraduationCap className="size-7" />
                  </div>
                )}
                <div>
                  <h2 className="text-xl font-black uppercase tracking-tight text-foreground">
                    {record.institution}
                  </h2>
                  <p className="text-xs font-semibold text-muted-foreground">
                    OFFICIAL LIFETIME ACADEMIC TRANSCRIPT
                  </p>
                </div>
              </div>
            </div>

            <div className="text-right text-xs">
              <div className="inline-flex items-center gap-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold px-3 py-1 rounded-full border border-emerald-500/30 mb-1">
                <ShieldCheck className="size-3.5" /> VERIFIED IDENTITY RECORD
              </div>
              <p className="font-mono text-[11px] text-muted-foreground">
                Verification ID: {verificationId}
              </p>
              <p className="text-[11px] text-muted-foreground">Issue Date: {issueDate}</p>
            </div>
          </div>

          {/* Student & Degree Details */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs rounded-xl bg-muted/30 p-4 border border-border/60">
            <div>
              <p className="text-muted-foreground font-medium">Program / Degree</p>
              <p className="font-bold text-foreground mt-0.5">{record.program}</p>
            </div>
            <div>
              <p className="text-muted-foreground font-medium">Education Level</p>
              <p className="font-bold text-foreground mt-0.5 uppercase">
                {record.educationLevel.replace(/_/g, " ")}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground font-medium">Major / Specialization</p>
              <p className="font-bold text-foreground mt-0.5">{record.major || "General"}</p>
            </div>
            <div>
              <p className="text-muted-foreground font-medium">Student ID</p>
              <p className="font-mono font-bold text-foreground mt-0.5">
                {record.studentId || "N/A"}
              </p>
            </div>
          </div>

          {/* Semesters and Course Results */}
          {record.semesters && record.semesters.length > 0 ? (
            <div className="space-y-6">
              {record.semesters.map((sem: any, index: number) => (
                <div key={sem.id || index} className="space-y-2">
                  <div className="flex items-center justify-between border-b border-border pb-1">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                      {sem.semesterName} — {sem.academicYear}
                    </h3>
                    {sem.cgpa && (
                      <span className="text-xs font-bold text-primary">
                        Term GPA: {sem.cgpa}
                      </span>
                    )}
                  </div>

                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-border bg-muted/40 text-[11px] font-semibold text-muted-foreground">
                      <tr>
                        <th className="py-2 px-3">Course Code</th>
                        <th className="py-2 px-3">Course Title</th>
                        <th className="py-2 px-3 text-center">Credit</th>
                        <th className="py-2 px-3 text-center">Grade</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                      {sem.courses?.map((c: any, cIdx: number) => (
                        <tr key={c.id || cIdx}>
                          <td className="py-2 px-3 font-mono font-semibold">{c.courseCode}</td>
                          <td className="py-2 px-3">{c.courseName}</td>
                          <td className="py-2 px-3 text-center">{c.credit}</td>
                          <td className="py-2 px-3 text-center font-bold text-primary">
                            {c.grade}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-border p-6 text-center text-xs text-muted-foreground">
              Cumulative transcript record with no individual course breakdown.
            </div>
          )}

          {/* Transcript Summary */}
          <div className="grid grid-cols-3 gap-4 border-t-2 border-border pt-4 text-xs text-center font-semibold">
            <div className="rounded-lg bg-muted/40 p-2.5">
              <p className="text-muted-foreground text-[11px]">Cumulative GPA</p>
              <p className="text-base font-bold text-foreground mt-0.5">
                {record.cgpa !== null && record.cgpa !== undefined
                  ? `${record.cgpa} / ${record.scale || 4.0}`
                  : "N/A"}
              </p>
            </div>
            <div className="rounded-lg bg-muted/40 p-2.5">
              <p className="text-muted-foreground text-[11px]">Total Credits Passed</p>
              <p className="text-base font-bold text-foreground mt-0.5">
                {record.credits || 0}
              </p>
            </div>
            <div className="rounded-lg bg-muted/40 p-2.5">
              <p className="text-muted-foreground text-[11px]">Completion Status</p>
              <p className="text-base font-bold text-emerald-600 dark:text-emerald-400 mt-0.5 uppercase">
                {record.currentStatus.replace(/_/g, " ")}
              </p>
            </div>
          </div>

          {/* Institutional Stamp / Seal Footer */}
          <div className="pt-8 flex items-end justify-between text-xs text-muted-foreground border-t border-border/40">
            <div>
              <p className="font-semibold text-foreground">IdentityOS Verification Protocol</p>
              <p className="text-[10px]">Cryptographically Verified Academic Portfolio</p>
            </div>
            <div className="text-right">
              <div className="size-16 rounded-full border-2 border-dashed border-primary/50 flex items-center justify-center text-[9px] font-bold uppercase text-primary tracking-tighter text-center p-1 leading-tight">
                OFFICIAL SEAL OF IDENTITY
              </div>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
