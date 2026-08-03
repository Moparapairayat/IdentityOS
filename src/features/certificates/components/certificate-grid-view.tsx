"use client";

import {
  Archive,
  Award,
  Calendar,
  Copy,
  Edit,
  Eye,
  MoreVertical,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  ExternalLink,
  CheckCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuItem } from "@/components/ui/dropdown-menu";

interface CertificateItem {
  id: string;
  title: string;
  certificateNumber?: string | null;
  credentialId?: string | null;
  issuer: string;
  issuerLogo?: string | null;
  issueDate: string | Date;
  expiryDate?: string | Date | null;
  noExpiration: boolean;
  category: string;
  level: string;
  skills: string[];
  description?: string | null;
  verificationUrl?: string | null;
  verificationId?: string | null;
  verificationStatus: string;
  status: string;
  isArchived: boolean;
}

interface CertificateGridViewProps {
  records: CertificateItem[];
  onView: (record: CertificateItem) => void;
  onEdit: (record: CertificateItem) => void;
  onDuplicate: (id: string) => void;
  onArchive: (id: string, isArchived: boolean) => void;
  onDelete: (id: string) => void;
}

export function CertificateGridView({
  records,
  onView,
  onEdit,
  onDuplicate,
  onArchive,
  onDelete,
}: CertificateGridViewProps) {
  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
          <Award className="size-7" />
        </div>
        <h3 className="text-lg font-semibold">No Professional Certificates Found</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          Add your Google, AWS, Microsoft, Coursera, or custom certifications to verify your capabilities.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {records.map((record) => {
        const issueYear = new Date(record.issueDate).getFullYear();
        const isExpired = !record.noExpiration && record.expiryDate && new Date(record.expiryDate) < new Date();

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
                    {record.issuerLogo ? (
                      <img
                        src={record.issuerLogo}
                        alt={record.issuer}
                        className="size-11 rounded-xl object-cover"
                      />
                    ) : (
                      <Award className="size-6" />
                    )}
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                      {record.issuer}
                    </span>
                    <h3 className="text-base font-semibold leading-snug line-clamp-1 group-hover:text-primary transition-colors">
                      {record.title}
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
                    <Eye className="size-3.5 mr-1" /> Inspect Details
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onEdit(record)}>
                    <Edit className="size-3.5 mr-1" /> Edit Certificate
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

              {/* Credential ID & Category */}
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                <span className="font-semibold uppercase tracking-wider text-[10px] bg-muted px-2 py-0.5 rounded">
                  {record.category.replace(/_/g, " ")}
                </span>
                {record.credentialId && (
                  <span className="font-mono text-[11px] truncate max-w-[140px]">
                    ID: {record.credentialId}
                  </span>
                )}
              </div>

              {/* Skills Tags */}
              {record.skills && record.skills.length > 0 && (
                <div className="flex flex-wrap gap-1 my-3">
                  {record.skills.slice(0, 3).map((skill, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-semibold bg-primary/10 text-primary px-2 py-0.5 rounded-md"
                    >
                      {skill}
                    </span>
                  ))}
                  {record.skills.length > 3 && (
                    <span className="text-[10px] font-medium text-muted-foreground px-1">
                      +{record.skills.length - 3} more
                    </span>
                  )}
                </div>
              )}

              {/* Status & Verification Badges */}
              <div className="flex flex-wrap items-center gap-1.5 my-3">
                <Badge variant={isExpired ? "destructive" : "secondary"}>
                  {record.noExpiration ? "No Expiration" : isExpired ? "Expired" : "Active"}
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

            {/* Footer */}
            <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="size-3.5 text-primary" />
                Issued {issueYear}
              </span>
              {record.verificationUrl && (
                <a
                  href={record.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-primary hover:underline font-semibold"
                >
                  Verify <ExternalLink className="size-3" />
                </a>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
