"use client";

import { useState, useEffect } from "react";
import { ShieldCheck, LockKeyhole, FileCheck, Key, CheckCircle2, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { generateEnterpriseSecurityReportAction } from "@/features/system/actions/system-actions";

export function SystemEnterpriseSecurityView() {
  const [data, setData]           = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    generateEnterpriseSecurityReportAction().then((res) => {
      setData(res);
      setIsLoading(false);
    });
  }, []);

  if (isLoading) {
    return (
      <div className="flex h-48 items-center justify-center rounded-2xl border border-border bg-card">
        <div className="size-8 animate-spin rounded-full border-2 border-rose-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-5 shadow-sm flex items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold text-muted-foreground uppercase">Enterprise Security Score</span>
          <p className="text-3xl font-extrabold text-rose-500">{data.securityScore}%</p>
          <p className="text-xs text-muted-foreground mt-1">{data.reportSummary}</p>
        </div>
        <ShieldCheck className="size-12 text-rose-500/30 shrink-0" />
      </div>

      {/* Compliance Certifications Ready */}
      <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
        <h4 className="text-xs font-bold text-foreground flex items-center gap-2">
          <FileCheck className="size-4 text-emerald-500" />
          Enterprise Compliance & Standards Readiness
        </h4>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "GDPR Compliance",      status: "READY", color: "bg-emerald-600" },
            { label: "ISO 27001 Certification",status: "READY", color: "bg-emerald-600" },
            { label: "SOC 2 Type II",        status: "READY", color: "bg-emerald-600" },
            { label: "Data Retention",        status: "365 DAYS", color: "bg-indigo-600" },
          ].map((item) => (
            <div key={item.label} className="p-3 rounded-xl bg-muted/20 border border-border/60 text-center space-y-1">
              <Badge variant="default" className={`${item.color} text-white font-mono text-[9px]`}>
                {item.status}
              </Badge>
              <p className="text-xs font-bold text-foreground">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Security Controls Matrix */}
      <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
        <h4 className="text-xs font-bold text-foreground flex items-center gap-2">
          <LockKeyhole className="size-4 text-rose-500" />
          Active Security Controls & Policies
        </h4>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(data.controls).map(([key, val]: [string, any]) => (
            <div key={key} className="p-3 rounded-xl border border-border/60 bg-muted/20 space-y-0.5">
              <span className="text-[10px] font-bold text-muted-foreground uppercase">{key}</span>
              <p className="text-xs font-bold text-foreground">{val}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
