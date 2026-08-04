"use client";

import {
  Archive,
  Calendar,
  Copy,
  Edit,
  Eye,
  GraduationCap,
  Globe,
  MoreVertical,
  RotateCcw,
  Trash2,
  ShieldCheck,
  ShieldAlert,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuItem } from "@/components/ui/dropdown-menu";

interface AcademicRecordItem {
  id: string;
  institution: string;
  institutionLogo?: string | null;
  country: string;
  city?: string | null;
  educationLevel: string;
  program: string;
  major?: string | null;
  department?: string | null;
  startDate: string | Date;
  endDate?: string | Date;
  currentStatus: string;
  graduated: boolean;
  cgpa?: number | null;
  scale?: number | null;
  verificationStatus: string;
  isArchived: boolean;
}

interface AcademicGridViewProps {
  records: AcademicRecordItem[];
  onView: (record: AcademicRecordItem) => void;
  onEdit: (record: AcademicRecordItem) => void;
  onDuplicate: (id: string) => void;
  onArchive: (id: string, isArchived: boolean) => void;
  onDelete: (id: string) => void;
}

export function AcademicGridView({
  records,
  onView,
  onEdit,
  onDuplicate,
  onArchive,
  onDelete,
}: AcademicGridViewProps) {
  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 p-12 text-center bg-white/50 dark:bg-slate-900/30 space-y-3">
        <div className="size-12 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
          <GraduationCap className="size-6" />
        </div>
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">No Academic Records Found</h3>
        <p className="text-xs text-muted-foreground max-w-sm">
          Start building your verified lifetime academic portfolio by adding your first degree or certificate.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {records.map((record) => {
        const startYear = new Date(record.startDate).getFullYear();
        const endYear = record.endDate
          ? new Date(record.endDate).getFullYear()
          : record.currentStatus === "ENROLLED"
          ? "Present"
          : "N/A";

        return (
          <div
            key={record.id}
            className="group relative flex flex-col justify-between rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/60 p-5 shadow-sm hover:shadow-md hover:border-emerald-500/40 transition-all space-y-4"
          >
            {/* Background Watermark SVG */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
              <div className="absolute -right-6 -bottom-6 opacity-[0.03] group-hover:scale-110 transition-transform">
                <GraduationCap className="size-48 text-emerald-900 dark:text-emerald-200" />
              </div>
            </div>

            <div className="relative z-10 space-y-3">
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-base border border-emerald-500/20">
                    {record.institutionLogo ? (
                      <img
                        src={record.institutionLogo}
                        alt={record.institution}
                        className="size-11 rounded-2xl object-cover"
                      />
                    ) : (
                      <GraduationCap className="size-5" />
                    )}
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block">
                      {record.educationLevel.replace(/_/g, " ")}
                    </span>
                    <h3 className="text-base font-extrabold leading-tight text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-1">
                      {record.program}
                    </h3>
                  </div>
                </div>

                <DropdownMenu
                  trigger={
                    <Button variant="ghost" size="icon" className="size-8 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                      <MoreVertical className="size-4" />
                    </Button>
                  }
                >
                  <DropdownMenuItem onClick={() => onView(record)}>
                    <Eye className="size-3.5 mr-1.5 shrink-0" /> View Details & Scanned Copy
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onEdit(record)}>
                    <Edit className="size-3.5 mr-1.5 shrink-0" /> Edit Record
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onDuplicate(record.id)}>
                    <Copy className="size-3.5 mr-1.5 shrink-0" /> Duplicate
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onArchive(record.id, record.isArchived)}>
                    {record.isArchived ? (
                      <>
                        <RotateCcw className="size-3.5 mr-1.5 shrink-0" /> Unarchive
                      </>
                    ) : (
                      <>
                        <Archive className="size-3.5 mr-1.5 shrink-0" /> Archive
                      </>
                    )}
                  </DropdownMenuItem>
                  <DropdownMenuItem destructive onClick={() => onDelete(record.id)}>
                    <Trash2 className="size-3.5 mr-1.5 shrink-0" /> Delete
                  </DropdownMenuItem>
                </DropdownMenu>
              </div>

              {/* Institution & Details */}
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-slate-900 dark:text-slate-100 line-clamp-1">
                  {record.institution}
                </p>

                {(record.major || record.department) && (
                  <p className="text-[11px] text-muted-foreground line-clamp-1">
                    {record.major ? `Major: ${record.major}` : record.department}
                  </p>
                )}
              </div>

              {/* Metadata Badges */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                  {record.currentStatus.replace(/_/g, " ")}
                </span>

                {record.cgpa !== null && record.cgpa !== undefined && (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                    CGPA: {record.cgpa} / {record.scale || 4.0}
                  </span>
                )}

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

            {/* Footer */}
            <div className="relative z-10 pt-3 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5 font-medium">
                <Calendar className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                {startYear} - {endYear}
              </span>
              <span className="flex items-center gap-1 text-[11px] font-medium">
                <Globe className="size-3 text-slate-400" />
                {record.city ? `${record.city}, ${record.country}` : record.country}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
