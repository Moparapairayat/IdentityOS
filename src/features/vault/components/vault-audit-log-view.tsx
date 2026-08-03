"use client";

import { useState, useEffect } from "react";
import { ShieldCheck, LockKeyhole, Clock, AlertTriangle, FileKey } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getVaultAuditLogAction } from "@/features/vault/actions/vault-actions";

export function VaultAuditLogView() {
  const [logs, setLogs]         = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getVaultAuditLogAction(50).then((res) => {
      setLogs(res || []);
      setIsLoading(false);
    });
  }, []);

  if (isLoading) {
    return (
      <div className="flex h-48 items-center justify-center rounded-2xl border border-border bg-card">
        <div className="size-8 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 flex items-start gap-3">
        <ShieldCheck className="size-5 text-emerald-500 mt-0.5 shrink-0" />
        <div>
          <p className="text-sm font-bold text-foreground">Zero Trust Audit Log</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Immutable security event log tracking every access, integrity verification, update, and deletion in real time.
          </p>
        </div>
      </div>

      {logs.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 rounded-2xl border border-dashed border-border bg-card text-center">
          <Clock className="size-10 text-muted-foreground mb-3" />
          <p className="text-sm font-bold">No Audit Log Records</p>
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border bg-muted/40 text-[10px] uppercase font-bold text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Action</th>
                  <th className="px-4 py-3">Document</th>
                  <th className="px-4 py-3">Details</th>
                  <th className="px-4 py-3">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-muted/20 transition-colors">
                    <td className="px-4 py-3 font-semibold text-foreground">
                      <Badge variant="outline" className="text-[9px] font-bold border-emerald-500/20 bg-emerald-500/10 text-emerald-600">
                        {log.action.replace(/_/g, " ")}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-foreground font-medium">
                      {log.document?.title || "N/A"}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground max-w-xs truncate">
                      {log.details || "—"}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                      {new Date(log.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
