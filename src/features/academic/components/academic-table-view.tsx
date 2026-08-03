"use client";

import {
  Archive,
  Copy,
  Edit,
  Eye,
  GraduationCap,
  MoreVertical,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuItem } from "@/components/ui/dropdown-menu";

interface AcademicRecordItem {
  id: string;
  program: string;
  major?: string;
  institution: string;
  country: string;
  educationLevel: string;
  startDate: string | Date;
  endDate?: string | Date;
  currentStatus: string;
  cgpa?: number | null;
  scale?: number | null;
  graduated: boolean;
  isArchived: boolean;
}

interface AcademicTableViewProps {
  records: AcademicRecordItem[];
  onView: (record: AcademicRecordItem) => void;
  onEdit: (record: AcademicRecordItem) => void;
  onDuplicate: (id: string) => void;
  onArchive: (id: string, isArchived: boolean) => void;
  onDelete: (id: string) => void;
}

export function AcademicTableView({
  records,
  onView,
  onEdit,
  onDuplicate,
  onArchive,
  onDelete,
}: AcademicTableViewProps) {
  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center">
        <GraduationCap className="size-8 text-muted-foreground mb-2" />
        <p className="text-sm font-medium">No records to display</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-border bg-muted/50 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <tr>
            <th className="px-4 py-3.5">Degree / Program</th>
            <th className="px-4 py-3.5">Institution</th>
            <th className="px-4 py-3.5">Level</th>
            <th className="px-4 py-3.5">Timeline</th>
            <th className="px-4 py-3.5">CGPA</th>
            <th className="px-4 py-3.5">Status</th>
            <th className="px-4 py-3.5 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/60">
          {records.map((record) => {
            const startYear = new Date(record.startDate).getFullYear();
            const endYear = record.endDate
              ? new Date(record.endDate).getFullYear()
              : record.currentStatus === "ENROLLED"
              ? "Present"
              : "N/A";

            return (
              <tr key={record.id} className="transition-colors hover:bg-accent/40">
                <td className="px-4 py-3 font-semibold text-foreground">
                  <div>
                    <span className="font-semibold line-clamp-1">{record.program}</span>
                    {record.major && (
                      <span className="text-xs font-normal text-muted-foreground block">
                        Major: {record.major}
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3 font-medium text-foreground">
                  <span className="line-clamp-1">{record.institution}</span>
                  <span className="text-xs text-muted-foreground block">{record.country}</span>
                </td>
                <td className="px-4 py-3">
                  <Badge variant="outline" className="text-xs font-semibold uppercase">
                    {record.educationLevel.replace(/_/g, " ")}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">
                  {startYear} - {endYear}
                </td>
                <td className="px-4 py-3 font-medium">
                  {record.cgpa !== null && record.cgpa !== undefined ? (
                    <span className="font-semibold text-primary">
                      {record.cgpa} / {record.scale || 4.0}
                    </span>
                  ) : (
                    <span className="text-xs text-muted-foreground">N/A</span>
                  )}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <Badge variant={record.graduated ? "default" : "secondary"} className="text-xs">
                    {record.currentStatus.replace(/_/g, " ")}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-right">
                  <DropdownMenu
                    trigger={
                      <Button variant="ghost" size="icon" className="size-8 rounded-lg">
                        <MoreVertical className="size-4" />
                      </Button>
                    }
                  >
                    <DropdownMenuItem onClick={() => onView(record)}>
                      <Eye className="size-3.5 mr-1" /> Details
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onEdit(record)}>
                      <Edit className="size-3.5 mr-1" /> Edit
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
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
