"use client";

import { ShieldAlert, Globe, Clock, Monitor, Lock, Ban } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface AccessLogItem {
  id: string;
  eventType: string;
  visitorIp?: string | null;
  country?: string | null;
  userAgent?: string | null;
  createdAt: Date;
  shareLink?: {
    title: string;
    token: string;
    recipientType: string;
  } | null;
}

interface ShareAccessLogsViewProps {
  logs: AccessLogItem[];
}

export function ShareAccessLogsView({ logs }: ShareAccessLogsViewProps) {
  if (logs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <ShieldAlert className="size-8 text-amber-500 mb-2" />
        <h3 className="text-lg font-semibold">No Access Audit Logs Recorded</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          When recipients visit or attempt to unlock your share links, security events will appear here in real time.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="border-b border-border/60 pb-3 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
            <ShieldAlert className="size-5 text-amber-500" />
            Security & Access Audit Logs
          </h3>
          <p className="text-xs text-muted-foreground">
            Real-time tracking of visitor IP addresses, location estimates, browser details, and security challenges
          </p>
        </div>
        <Badge variant="outline" className="font-mono">
          {logs.length} Logged Audit Events
        </Badge>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-4 py-3.5">Event Type</th>
              <th className="px-4 py-3.5">Share Link</th>
              <th className="px-4 py-3.5">Visitor IP & Location</th>
              <th className="px-4 py-3.5">User Agent / Device</th>
              <th className="px-4 py-3.5 text-right">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {logs.map((log) => {
              const dateStr = new Date(log.createdAt).toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              });

              return (
                <tr key={log.id} className="transition-colors hover:bg-accent/40">
                  <td className="px-4 py-3 font-semibold text-xs whitespace-nowrap">
                    {log.eventType === "VIEW" ? (
                      <Badge variant="default" className="bg-emerald-600 text-white text-[10px]">
                        Access View
                      </Badge>
                    ) : log.eventType === "FAILED_PASSWORD" ? (
                      <Badge variant="destructive" className="text-[10px]">
                        Failed Password
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="text-[10px]">
                        {log.eventType}
                      </Badge>
                    )}
                  </td>

                  <td className="px-4 py-3 text-xs font-semibold text-foreground max-w-xs truncate">
                    {log.shareLink?.title || "Direct Share Link"}
                  </td>

                  <td className="px-4 py-3 text-xs whitespace-nowrap">
                    <span className="font-mono font-semibold text-primary block">{log.visitorIp || "127.0.0.1"}</span>
                    <span className="text-[10px] text-muted-foreground">{log.country || "United States"}</span>
                  </td>

                  <td className="px-4 py-3 text-xs max-w-xs truncate text-muted-foreground font-mono">
                    {log.userAgent || "Mozilla/5.0 (Windows NT 10.0)"}
                  </td>

                  <td className="px-4 py-3 text-right text-xs font-mono text-muted-foreground whitespace-nowrap">
                    {dateStr}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
