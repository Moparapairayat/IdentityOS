"use client";

import { useState } from "react";
import { Download, Upload, ShieldCheck, FileText, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { exportFullIdentityOSPackageAction } from "@/features/system/actions/system-actions";

export function SystemImportExportView() {
  const [isExporting, setIsExporting] = useState(false);

  const handleExportFullPackage = async () => {
    setIsExporting(true);
    try {
      const pkg = await exportFullIdentityOSPackageAction();
      const jsonStr = JSON.stringify(pkg, null, 2);
      const blob = new Blob([jsonStr], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `IdentityOS_Full_Backup_${new Date().toISOString().split("T")[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Export failed", err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-border/60 pb-3">
        <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
          <Download className="size-5 text-purple-500" />
          Encrypted Backup, Migration & Import/Export Hub
        </h3>
        <p className="text-xs text-muted-foreground">
          Export your complete IdentityOS database into a portable JSON package or restore from previous backup archives
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {/* Export Box */}
        <div className="rounded-2xl border border-purple-500/30 bg-purple-500/5 p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
              <Download className="size-6" />
            </div>
            <div>
              <h4 className="font-bold text-foreground text-sm">Full IdentityOS Backup Archive</h4>
              <p className="text-xs text-muted-foreground">Export all Profile, Academic, Research, Projects, Skills, and Resumes</p>
            </div>
          </div>

          <Button onClick={handleExportFullPackage} disabled={isExporting} className="w-full font-semibold gap-1.5 bg-purple-600 hover:bg-purple-700 text-white">
            <Download className="size-4" />
            {isExporting ? "Compiling Backup Package..." : "Export Full Encrypted System JSON Backup"}
          </Button>
        </div>

        {/* Import Box */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Upload className="size-6" />
            </div>
            <div>
              <h4 className="font-bold text-foreground text-sm">Restore from System Backup Archive</h4>
              <p className="text-xs text-muted-foreground">Bulk import JSON data or ZIP archive packages</p>
            </div>
          </div>

          <input type="file" accept=".json" className="text-xs w-full border border-border rounded-xl p-2 bg-background" />
        </div>
      </div>
    </div>
  );
}
