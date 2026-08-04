"use client";

import { useState } from "react";
import { Layers, Github, Database, Globe, Loader2, Sparkles, UserCheck, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const integrationsList = [
  { id: "github", name: "GitHub Direct Sync", desc: "Auto-fetch profile, repositories, bio, location, and contributions", status: "CONNECTED", icon: Github },
  { id: "orcid", name: "ORCID Academic Portal", desc: "Import peer-reviewed papers, citations, and DOI publications", status: "CONNECTED", icon: Globe },
  { id: "r2", name: "Cloudflare R2 Storage", desc: "S3-compatible encrypted cloud storage for document vaults", status: "CONNECTED", icon: Database },
  { id: "linkedin", name: "LinkedIn Professional", desc: "Synchronize professional profile summaries and experiences", status: "READY", icon: Layers },
  { id: "gdrive", name: "Google Drive Backup", desc: "Automated off-site encrypted backup vault sync", status: "READY", icon: Layers },
];

export function SystemIntegrationsView() {
  const [activeIntegration, setActiveIntegration] = useState<string | null>(null);
  const [githubUserInput, setGithubUserInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [githubData, setGithubData] = useState<{
    username: string;
    name: string;
    avatar_url: string;
    bio: string;
    location: string;
    public_repos: number;
    followers: number;
    html_url: string;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleTestGithubFetch = async () => {
    if (!githubUserInput.trim()) return;
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/integrations/github/fetch?username=${encodeURIComponent(githubUserInput)}`);
      const data = await res.json();
      if (res.ok && data.success) {
        setGithubData(data.data);
      } else {
        setErrorMsg(data.error || "GitHub account not found");
      }
    } catch (err) {
      console.error("Failed to fetch GitHub profile", err);
      setErrorMsg("Failed to connect to GitHub API");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-border/60 pb-3">
        <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
          <Layers className="size-5 text-emerald-600 dark:text-emerald-400" />
          Ecosystem Connectors & Social Integrations
        </h3>
        <p className="text-xs text-muted-foreground">
          Manage live API connectors with GitHub, ORCID, Cloudflare R2, LinkedIn, and Google Drive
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
                  <div className="flex size-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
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
                <Button
                  onClick={() => {
                    setActiveIntegration(item.id);
                    if (item.id === "github" && !githubUserInput) {
                      setGithubUserInput("octocat");
                    }
                  }}
                  variant="outline"
                  size="sm"
                  className="h-7 text-xs font-semibold rounded-lg cursor-pointer hover:bg-emerald-500/10 hover:text-emerald-600"
                >
                  Configure Connector
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* GitHub Integration Testing Drawer / Section */}
      {activeIntegration === "github" && (
        <div className="rounded-3xl border border-emerald-500/30 bg-emerald-500/5 p-5 space-y-4 animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Github className="size-5 text-emerald-600 dark:text-emerald-400" />
              <h4 className="font-extrabold text-sm text-foreground">GitHub Live Auto-Import Connector</h4>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setActiveIntegration(null)} className="h-7 text-xs font-bold">
              Close
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-2">
            <input
              type="text"
              placeholder="Enter GitHub username (e.g. torvalds, shadcn)"
              value={githubUserInput}
              onChange={(e) => setGithubUserInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleTestGithubFetch()}
              className="flex-1 h-9.5 rounded-xl border border-border bg-card px-3 text-xs font-mono text-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <Button
              onClick={handleTestGithubFetch}
              disabled={isLoading}
              className="h-9.5 px-4 rounded-xl font-bold text-xs bg-emerald-600 hover:bg-emerald-700 text-white gap-1.5 cursor-pointer shrink-0"
            >
              {isLoading ? <Loader2 className="size-3.5 animate-spin" /> : <Sparkles className="size-3.5" />}
              <span>{isLoading ? "Fetching..." : "Fetch GitHub Data"}</span>
            </Button>
          </div>

          {errorMsg && (
            <p className="text-xs font-bold text-destructive bg-destructive/10 p-2.5 rounded-xl">{errorMsg}</p>
          )}

          {githubData && (
            <div className="rounded-2xl border border-border bg-card p-4 space-y-3">
              <div className="flex items-center gap-3">
                <img src={githubData.avatar_url} alt={githubData.name} className="size-12 rounded-full border-2 border-emerald-500/40 object-cover" />
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <h5 className="font-extrabold text-sm text-foreground">{githubData.name}</h5>
                    <UserCheck className="size-4 text-emerald-500" />
                  </div>
                  <p className="text-xs text-muted-foreground font-mono">@{githubData.username}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono pt-2 border-t border-border/60">
                <div className="bg-muted/40 p-2 rounded-xl">
                  <span className="text-[10px] text-muted-foreground block font-sans">LOCATION</span>
                  <span className="font-bold text-foreground">{githubData.location || "Global"}</span>
                </div>
                <div className="bg-muted/40 p-2 rounded-xl">
                  <span className="text-[10px] text-muted-foreground block font-sans">PUBLIC REPOS</span>
                  <span className="font-bold text-foreground">{githubData.public_repos}</span>
                </div>
                <div className="bg-muted/40 p-2 rounded-xl">
                  <span className="text-[10px] text-muted-foreground block font-sans">FOLLOWERS</span>
                  <span className="font-bold text-foreground">{githubData.followers}</span>
                </div>
                <div className="bg-muted/40 p-2 rounded-xl flex items-center justify-between">
                  <span className="text-[10px] text-muted-foreground block font-sans">PROFILE</span>
                  <a href={githubData.html_url} target="_blank" rel="noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:underline">
                    <ExternalLink className="size-3.5" />
                  </a>
                </div>
              </div>

              {githubData.bio && (
                <p className="text-xs text-muted-foreground bg-muted/20 p-2.5 rounded-xl leading-relaxed italic">
                  "{githubData.bio}"
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
