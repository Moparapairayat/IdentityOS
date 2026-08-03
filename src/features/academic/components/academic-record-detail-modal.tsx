"use client";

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
  User,
  CheckCircle,
  Building,
  ScrollText,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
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
  if (!record) return null;

  const startYear = new Date(record.startDate).getFullYear();
  const endYear = record.endDate
    ? new Date(record.endDate).getFullYear()
    : record.currentStatus === "ENROLLED"
    ? "Present"
    : "N/A";

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl">
        <DialogHeader className="border-b border-border/60 pb-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary font-bold text-lg">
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
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {record.educationLevel.replace(/_/g, " ")}
                </span>
                <DialogTitle className="text-xl font-bold leading-tight">
                  {record.program}
                </DialogTitle>
                <p className="text-sm font-medium text-muted-foreground flex items-center gap-1.5 mt-0.5">
                  <Building className="size-3.5" />
                  {record.institution}, {record.country}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-end gap-1.5 shrink-0">
              <Badge variant={record.graduated ? "default" : "secondary"}>
                {record.currentStatus.replace(/_/g, " ")}
              </Badge>
              {record.verificationStatus === "VERIFIED" ? (
                <Badge variant="default" className="bg-emerald-600 text-white flex items-center gap-1">
                  <ShieldCheck className="size-3" /> Verified
                </Badge>
              ) : (
                <Badge variant="outline" className="text-muted-foreground flex items-center gap-1">
                  <ShieldAlert className="size-3" /> {record.verificationStatus}
                </Badge>
              )}
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-2">
          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 rounded-xl bg-muted/40 p-4 border border-border/60">
            <div>
              <p className="text-xs text-muted-foreground font-medium">Cumulative GPA</p>
              <p className="text-lg font-bold text-foreground mt-0.5">
                {record.cgpa !== null && record.cgpa !== undefined
                  ? `${record.cgpa} / ${record.scale || 4.0}`
                  : "N/A"}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Total Credits</p>
              <p className="text-lg font-bold text-foreground mt-0.5">
                {record.credits || "N/A"}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Timeline</p>
              <p className="text-lg font-bold text-foreground mt-0.5">
                {startYear} - {endYear}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Student ID</p>
              <p className="text-lg font-bold text-foreground mt-0.5 truncate">
                {record.studentId || "N/A"}
              </p>
            </div>
          </div>

          {/* Program & Academic Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2 rounded-xl border border-border/60 p-4 bg-card">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <BookOpen className="size-3.5 text-primary" /> Specialization Details
              </h4>
              <div className="text-xs space-y-1.5">
                {record.major && (
                  <p>
                    <span className="font-semibold text-foreground">Major:</span> {record.major}
                  </p>
                )}
                {record.minor && (
                  <p>
                    <span className="font-semibold text-foreground">Minor:</span> {record.minor}
                  </p>
                )}
                {record.department && (
                  <p>
                    <span className="font-semibold text-foreground">Department:</span>{" "}
                    {record.department}
                  </p>
                )}
                {record.faculty && (
                  <p>
                    <span className="font-semibold text-foreground">Faculty:</span> {record.faculty}
                  </p>
                )}
                {record.session && (
                  <p>
                    <span className="font-semibold text-foreground">Session:</span> {record.session}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2 rounded-xl border border-border/60 p-4 bg-card">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Globe className="size-3.5 text-primary" /> Metadata & Verification
              </h4>
              <div className="text-xs space-y-1.5">
                <p>
                  <span className="font-semibold text-foreground">Language:</span>{" "}
                  {record.language || "English"}
                </p>
                {record.advisor && (
                  <p>
                    <span className="font-semibold text-foreground">Advisor:</span> {record.advisor}
                  </p>
                )}
                {record.registrationNumber && (
                  <p>
                    <span className="font-semibold text-foreground">Registration ID:</span>{" "}
                    {record.registrationNumber}
                  </p>
                )}
                {record.website && (
                  <p className="truncate">
                    <span className="font-semibold text-foreground">Website:</span>{" "}
                    <a
                      href={record.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      {record.website}
                    </a>
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Description / Summary */}
          {record.description && (
            <div className="space-y-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Description & Thesis Overview
              </h4>
              <p className="text-xs text-foreground leading-relaxed rounded-xl border border-border/60 p-3 bg-muted/20">
                {record.description}
              </p>
            </div>
          )}

          {/* Semesters & Courses Breakdown */}
          {record.semesters && record.semesters.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <ScrollText className="size-3.5 text-primary" /> Semester & Course Results (
                  {record.semesters.length})
                </h4>
                {onOpenTranscriptGenerator && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onOpenTranscriptGenerator(record)}
                    className="h-7 text-xs gap-1"
                  >
                    <FileText className="size-3.5" /> Generate Transcript PDF
                  </Button>
                )}
              </div>

              <div className="space-y-3">
                {record.semesters.map((sem: any, index: number) => (
                  <div
                    key={sem.id || index}
                    className="rounded-xl border border-border/70 bg-card p-3 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold border-b border-border/50 pb-2">
                      <span className="text-foreground">
                        {sem.semesterName} ({sem.academicYear})
                      </span>
                      <span className="text-primary font-bold">
                        Semester CGPA: {sem.cgpa ? sem.cgpa : "N/A"}
                      </span>
                    </div>

                    {sem.courses && sem.courses.length > 0 ? (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-[11px]">
                          <thead className="text-muted-foreground border-b border-border/40">
                            <tr>
                              <th className="py-1">Code</th>
                              <th className="py-1">Course Title</th>
                              <th className="py-1">Credits</th>
                              <th className="py-1">Grade</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-border/30">
                            {sem.courses.map((c: any, cIdx: number) => (
                              <tr key={c.id || cIdx}>
                                <td className="py-1 font-mono font-medium">{c.courseCode}</td>
                                <td className="py-1">{c.courseName}</td>
                                <td className="py-1">{c.credit}</td>
                                <td className="py-1 font-bold text-primary">{c.grade}</td>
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

          {/* Attachments / Certificate Links */}
          {record.attachments && record.attachments.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Award className="size-3.5 text-primary" /> Evidence Documents & Certificates (
                {record.attachments.length})
              </h4>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {record.attachments.map((att: any, attIdx: number) => (
                  <div
                    key={att.id || attIdx}
                    className="flex items-center justify-between rounded-xl border border-border/60 bg-card p-3 text-xs"
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <FileText className="size-4 shrink-0 text-primary" />
                      <div className="truncate">
                        <p className="font-semibold text-foreground truncate">{att.title}</p>
                        <p className="text-[10px] text-muted-foreground uppercase">
                          {att.category.replace(/_/g, " ")}
                        </p>
                      </div>
                    </div>
                    <a
                      href={att.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-primary font-semibold hover:underline shrink-0 ml-2"
                    >
                      <ExternalLink className="size-3.5" /> View
                    </a>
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
