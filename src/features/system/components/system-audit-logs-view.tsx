"use client";

import { ShieldCheck, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface AuditLogItem {
  id: string;
  action: string;
  resource: string;
  details?: string | null;
  createdAt: Date;
  ipAddress?: string | null;
}

interface SystemAuditLogsViewProps {
  logs: AuditLogItem[];
}

export function SystemAuditLogsView({ logs }: SystemAuditLogsViewProps) {
  if (logs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <ShieldCheck className="size-8 text-emerald-500 mb-2" />
        <h3 className="text-lg font-semibold">No System Audit Logs</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          System mutations, security setting updates, and API Key generations will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="border-b border-border/60 pb-3 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
            <ShieldCheck className="size-5 text-emerald-500" />
            Security & System Mutation Audit Logs
          </h3>
          <p className="text-xs text-muted-foreground">
            Immutable audit trial of admin actions, API key creations, and security policy modifications
          </p>
        </div>
        <Badge variant="outline" className="font-mono">
          {logs.length} Logged Audit Records
        </Badge>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-4 py-3.5">Action</th>
              <th className="px-4 py-3.5">Resource</th>
              <th className="px-4 py-3.5">Details</th>
              <th className="px-4 py-3.5 text-right">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {logs.map((log) => (
              <tr key={log.id} className="transition-colors hover:bg-accent/40">
                <td className="px-4 py-3 font-semibold text-xs whitespace-nowrap">
                  <Badge variant="secondary" className="text-[10px] font-mono">
                    {log.action}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-xs font-bold text-foreground">{log.resource}</td>
                <td className="px-4 py-3 text-xs text-muted-foreground font-mono">{log.details || "-"}</td>
                <td className="px-4 py-3 text-right text-xs font-mono text-muted-foreground whitespace-nowrap">
                  {new Date(log.createdAt).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
