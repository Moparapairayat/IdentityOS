"use client";

import {
  Archive,
  Award,
  Copy,
  Edit,
  Eye,
  MoreVertical,
  RotateCcw,
  ShieldCheck,
  ShieldAlert,
  Trash2,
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
  issueDate: string | Date;
  expiryDate?: string | Date | null;
  noExpiration: boolean;
  category: string;
  level: string;
  verificationStatus: string;
  status: string;
  isArchived: boolean;
}

interface CertificateTableViewProps {
  records: CertificateItem[];
  onView: (record: CertificateItem) => void;
  onEdit: (record: CertificateItem) => void;
  onDuplicate: (id: string) => void;
  onArchive: (id: string, isArchived: boolean) => void;
  onDelete: (id: string) => void;
}

export function CertificateTableView({
  records,
  onView,
  onEdit,
  onDuplicate,
  onArchive,
  onDelete,
}: CertificateTableViewProps) {
  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <Award className="size-8 text-muted-foreground mb-2" />
        <p className="text-sm font-medium">No certificates to display</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-border bg-muted/50 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <tr>
            <th className="px-4 py-3.5">Certificate / Title</th>
            <th className="px-4 py-3.5">Issuer</th>
            <th className="px-4 py-3.5">Credential ID</th>
            <th className="px-4 py-3.5">Issue Date</th>
            <th className="px-4 py-3.5">Expiry</th>
            <th className="px-4 py-3.5">Verification</th>
            <th className="px-4 py-3.5 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/60">
          {records.map((record) => {
            const issueStr = new Date(record.issueDate).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
            });

            const isExpired = !record.noExpiration && record.expiryDate && new Date(record.expiryDate) < new Date();
            const expiryStr = record.noExpiration
              ? "Never"
              : record.expiryDate
              ? new Date(record.expiryDate).toLocaleDateString("en-US", { year: "numeric", month: "short" })
              : "N/A";

            return (
              <tr key={record.id} className="transition-colors hover:bg-accent/40">
                <td className="px-4 py-3 font-semibold text-foreground">
                  <div>
                    <span className="font-semibold line-clamp-1">{record.title}</span>
                    <span className="text-[10px] uppercase font-bold text-primary block">
                      {record.category.replace(/_/g, " ")} • {record.level}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 font-medium text-foreground">
                  <span className="line-clamp-1">{record.issuer}</span>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                  {record.credentialId || "N/A"}
                </td>
                <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">
                  {issueStr}
                </td>
                <td className="px-4 py-3 text-xs whitespace-nowrap">
                  <Badge variant={isExpired ? "destructive" : "outline"}>
                    {expiryStr}
                  </Badge>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  {record.verificationStatus === "VERIFIED" ? (
                    <Badge variant="default" className="bg-emerald-600 text-white flex items-center gap-1 text-[10px]">
                      <ShieldCheck className="size-3" /> Verified
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="text-muted-foreground flex items-center gap-1 text-[10px]">
                      <ShieldAlert className="size-3" /> {record.verificationStatus}
                    </Badge>
                  )}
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
