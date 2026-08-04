"use client";

import { ShieldAlert, Globe, Clock, Monitor } from "lucide-react";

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
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 p-12 text-center bg-white/50 dark:bg-slate-900/30 space-y-3">
        <div className="size-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
          <ShieldAlert className="size-6" />
        </div>
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">No Access Audit Logs Recorded</h3>
        <p className="text-xs text-muted-foreground max-w-sm">
          When recipients visit or attempt to unlock your share links, security events will appear here in real time.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800/80 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="size-9 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
            <ShieldAlert className="size-4.5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">Security Audit Logs</h3>
            <p className="text-xs text-muted-foreground">Real-time tracking of visitor IP addresses, geolocation estimates, and security events</p>
          </div>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
          {logs.length} Audit Events
        </span>
      </div>

      <div className="rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/60 overflow-hidden shadow-sm">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-100/70 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800 text-[10px] font-black tracking-widest text-slate-500 uppercase">
            <tr>
              <th className="p-4">EVENT TYPE</th>
              <th className="p-4">SHARE LINK</th>
              <th className="p-4">VISITOR IP & LOCATION</th>
              <th className="p-4">USER AGENT / DEVICE</th>
              <th className="p-4 text-right">TIMESTAMP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60 font-medium">
            {logs.map((log) => {
              const dateStr = new Date(log.createdAt).toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              });

              return (
                <tr key={log.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="p-4 font-bold text-xs whitespace-nowrap">
                    {log.eventType === "VIEW" ? (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                        Access View
                      </span>
                    ) : log.eventType === "FAILED_PASSWORD" ? (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/10 text-rose-600 border border-rose-500/20">
                        Failed Password
                      </span>
                    ) : (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {log.eventType}
                      </span>
                    )}
                  </td>

                  <td className="p-4 font-bold text-slate-900 dark:text-slate-100 max-w-xs truncate">
                    {log.shareLink?.title || "Direct Share Link"}
                  </td>

                  <td className="p-4 whitespace-nowrap">
                    <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 block">{log.visitorIp || "127.0.0.1"}</span>
                    <span className="text-[10px] text-muted-foreground">{log.country || "United States"}</span>
                  </td>

                  <td className="p-4 max-w-xs truncate text-muted-foreground font-mono text-[11px]">
                    {log.userAgent || "Mozilla/5.0 (Windows NT 10.0)"}
                  </td>

                  <td className="p-4 text-right font-mono text-[11px] text-slate-500 whitespace-nowrap">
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
