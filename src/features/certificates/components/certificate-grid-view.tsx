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
} from "lucide-react";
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
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 p-12 text-center bg-white/50 dark:bg-slate-900/30 space-y-3">
        <div className="size-12 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
          <Award className="size-6" />
        </div>
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">No Professional Certificates Found</h3>
        <p className="text-xs text-muted-foreground max-w-sm">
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
            className="group relative flex flex-col justify-between rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/60 p-5 shadow-sm hover:shadow-md hover:border-emerald-500/40 transition-all space-y-4"
          >
            {/* Background Watermark SVG */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
              <div className="absolute -right-6 -bottom-6 opacity-[0.03] group-hover:scale-110 transition-transform">
                <Award className="size-48 text-emerald-900 dark:text-emerald-200" />
              </div>
            </div>

            <div className="relative z-10 space-y-3">
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-base border border-emerald-500/20">
                    {record.issuerLogo ? (
                      <img
                        src={record.issuerLogo}
                        alt={record.issuer}
                        className="size-11 rounded-2xl object-cover"
                      />
                    ) : (
                      <Award className="size-5" />
                    )}
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block">
                      {record.issuer}
                    </span>
                    <h3 className="text-base font-extrabold leading-tight text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-1">
                      {record.title}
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
                    <Eye className="size-3.5 mr-1.5 shrink-0" /> Inspect Details
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onEdit(record)}>
                    <Edit className="size-3.5 mr-1.5 shrink-0" /> Edit Certificate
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

              {/* Credential ID & Category */}
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                  {record.category.replace(/_/g, " ")}
                </span>
                {record.credentialId && (
                  <span className="font-mono text-[10px] text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md truncate max-w-[140px]">
                    ID: {record.credentialId}
                  </span>
                )}
              </div>

              {/* Skills Tags */}
              {record.skills && record.skills.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {record.skills.slice(0, 3).map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 text-[10px] font-mono font-bold"
                    >
                      {skill}
                    </span>
                  ))}
                  {record.skills.length > 3 && (
                    <span className="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 text-[10px] font-mono font-bold">
                      +{record.skills.length - 3} more
                    </span>
                  )}
                </div>
              )}

              {/* Status & Verification Badges */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  isExpired ? "bg-rose-500/10 text-rose-600 border border-rose-500/20" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                }`}>
                  {record.noExpiration ? "No Expiration" : isExpired ? "Expired" : "Active"}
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

            {/* Footer */}
            <div className="relative z-10 pt-3 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5 font-medium">
                <Calendar className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                Issued {issueYear}
              </span>
              {record.verificationUrl ? (
                <a
                  href={record.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-2xs transition-colors"
                >
                  Verify <ExternalLink className="size-3" />
                </a>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onView(record)}
                  className="h-8 px-3 rounded-xl text-xs font-bold border-slate-200 dark:border-slate-800 cursor-pointer"
                >
                  Inspect <Eye className="size-3" />
                </Button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
