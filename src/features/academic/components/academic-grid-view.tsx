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
import { Badge } from "@/components/ui/badge";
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
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
          <GraduationCap className="size-7" />
        </div>
        <h3 className="text-lg font-semibold">No Academic Records Found</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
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
            className="group relative flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-all hover:border-primary/40 hover:shadow-md"
          >
            <div>
              {/* Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-base">
                    {record.institutionLogo ? (
                      <img
                        src={record.institutionLogo}
                        alt={record.institution}
                        className="size-11 rounded-xl object-cover"
                      />
                    ) : (
                      <GraduationCap className="size-6" />
                    )}
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                      {record.educationLevel.replace(/_/g, " ")}
                    </span>
                    <h3 className="text-base font-semibold leading-snug line-clamp-1 group-hover:text-primary transition-colors">
                      {record.program}
                    </h3>
                  </div>
                </div>

                <DropdownMenu
                  trigger={
                    <Button variant="ghost" size="icon" className="size-8 rounded-lg">
                      <MoreVertical className="size-4" />
                    </Button>
                  }
                >
                  <DropdownMenuItem onClick={() => onView(record)}>
                    <Eye className="size-3.5 mr-1" /> View Details
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onEdit(record)}>
                    <Edit className="size-3.5 mr-1" /> Edit Record
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onDuplicate(record.id)}>
                    <Copy className="size-3.5 mr-1" /> Duplicate
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onArchive(record.id, record.isArchived)}>
                    {record.isArchived ? (
                      <>
                        <RotateCcw className="size-3.5 mr-1" /> Unarchive
                      </>
                    ) : (
                      <>
                        <Archive className="size-3.5 mr-1" /> Archive
                      </>
                    )}
                  </DropdownMenuItem>
                  <DropdownMenuItem destructive onClick={() => onDelete(record.id)}>
                    <Trash2 className="size-3.5 mr-1" /> Delete
                  </DropdownMenuItem>
                </DropdownMenu>
              </div>

              {/* Institution & Details */}
              <p className="text-sm font-medium text-foreground line-clamp-1 mb-1">
                {record.institution}
              </p>

              {(record.major || record.department) && (
                <p className="text-xs text-muted-foreground line-clamp-1 mb-3">
                  {record.major ? `Major: ${record.major}` : record.department}
                </p>
              )}

              {/* Metadata Badges */}
              <div className="flex flex-wrap items-center gap-1.5 my-3">
                <Badge variant={record.graduated ? "default" : "secondary"}>
                  {record.currentStatus.replace(/_/g, " ")}
                </Badge>

                {record.cgpa !== null && record.cgpa !== undefined && (
                  <Badge variant="outline" className="font-medium">
                    CGPA: {record.cgpa} / {record.scale || 4.0}
                  </Badge>
                )}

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

            {/* Footer */}
            <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="size-3.5 text-primary" />
                {startYear} - {endYear}
              </span>
              <span className="flex items-center gap-1">
                <Globe className="size-3.5" />
                {record.city ? `${record.city}, ${record.country}` : record.country}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
