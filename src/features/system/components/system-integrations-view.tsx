"use client";

import { Layers, Github, Database, Globe, CheckCircle2, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const integrationsList = [
  { id: "github", name: "GitHub Integration", desc: "Sync repositories, commits, and programming languages", status: "CONNECTED", icon: Github },
  { id: "orcid", name: "ORCID Academic Portal", desc: "Import peer-reviewed papers, citations, and DOI publications", status: "CONNECTED", icon: Globe },
  { id: "r2", name: "Cloudflare R2 Storage", desc: "S3-compatible encrypted cloud storage for document vaults", status: "CONNECTED", icon: Database },
  { id: "linkedin", name: "LinkedIn Professional", desc: "Synchronize professional profile summaries and experiences", status: "READY", icon: Layers },
  { id: "gdrive", name: "Google Drive Backup", desc: "Automated off-site encrypted backup vault sync", status: "READY", icon: Layers },
];

export function SystemIntegrationsView() {
  return (
    <div className="space-y-6">
      <div className="border-b border-border/60 pb-3">
        <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
          <Layers className="size-5 text-primary" />
          Integration Hub & Ecosystem Connectors
        </h3>
        <p className="text-xs text-muted-foreground">
          Manage third-party integrations with GitHub, ORCID, Cloudflare R2, LinkedIn, and Google Drive
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {integrationsList.map((item) => {
          const Icon = item.icon;
          const isConnected = item.status === "CONNECTED";

          return (
            <div key={item.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </div>
                  <Badge variant={isConnected ? "default" : "outline"} className={isConnected ? "bg-emerald-600 text-white text-[10px]" : "text-[10px]"}>
                    {item.status}
                  </Badge>
                </div>
                <h4 className="font-bold text-sm text-foreground">{item.name}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>

              <div className="pt-2 border-t border-border/60 flex items-center justify-between">
                <span className="text-[11px] font-mono text-muted-foreground">Status: Active</span>
                <Button variant="outline" size="sm" className="h-7 text-xs font-semibold">
                  Configure Connector
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
