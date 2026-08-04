"use client";

import { useState } from "react";
import { Cloud, HardDrive, Server, ShieldCheck, CheckCircle2, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface HostingTargetData {
  hostingTarget: "VERCEL_NEON" | "SELF_HOSTED_DOCKER" | "RAILWAY_CONTAINER";
  storageDriver: "LOCAL_DISK" | "CLOUDFLARE_R2" | "AWS_S3";
}

export function StepHostingTarget({
  initialData,
  onNext,
}: {
  initialData: HostingTargetData;
  onNext: (data: HostingTargetData) => void;
  onBack?: () => void;
}) {
  const [target, setTarget] = useState<"VERCEL_NEON" | "SELF_HOSTED_DOCKER" | "RAILWAY_CONTAINER">(
    initialData.hostingTarget || "VERCEL_NEON"
  );
  const [storage, setStorage] = useState<"LOCAL_DISK" | "CLOUDFLARE_R2" | "AWS_S3">(
    initialData.storageDriver || "LOCAL_DISK"
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext({ hostingTarget: target, storageDriver: storage });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 animate-in fade-in-50 duration-200">
      <div className="text-center space-y-1">
        <div className="inline-flex items-center justify-center size-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shadow-xs mb-1">
          <Server className="size-5" />
        </div>
        <h2 className="text-lg font-black text-foreground tracking-tight">Where is your project hosted?</h2>
        <p className="text-[11px] text-muted-foreground max-w-xs mx-auto leading-tight">
          Select your hosting environment and where vault documents should be stored.
        </p>
      </div>

      {/* Target Options Grid */}
      <div className="space-y-2">
        {/* Target 1: Vercel + Neon */}
        <div
          onClick={() => {
            setTarget("VERCEL_NEON");
            setStorage("CLOUDFLARE_R2");
          }}
          className={`p-3 rounded-xl border transition-all duration-150 cursor-pointer flex items-center gap-3 relative ${
            target === "VERCEL_NEON"
              ? "bg-emerald-500/10 dark:bg-emerald-950/40 border-emerald-500/50 shadow-xs ring-1 ring-emerald-500/30"
              : "bg-card/90 border-border/80 hover:border-emerald-500/30"
          }`}
        >
          <div className={`size-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${target === "VERCEL_NEON" ? "bg-emerald-600 text-white shadow-xs" : "bg-muted text-muted-foreground"}`}>
            <Cloud className="size-4" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <p className="text-xs font-black text-foreground">Vercel & Neon Cloud</p>
              {target === "VERCEL_NEON" && <CheckCircle2 className="size-3.5 text-emerald-500 shrink-0" />}
            </div>
            <p className="text-[10px] text-muted-foreground truncate">Vercel serverless edge with Neon Postgres & Cloud Storage</p>
          </div>
        </div>

        {/* Target 2: Self-Hosted VPS / Docker */}
        <div
          onClick={() => {
            setTarget("SELF_HOSTED_DOCKER");
            setStorage("LOCAL_DISK");
          }}
          className={`p-3 rounded-xl border transition-all duration-150 cursor-pointer flex items-center gap-3 relative ${
            target === "SELF_HOSTED_DOCKER"
              ? "bg-teal-500/10 dark:bg-teal-950/40 border-teal-500/50 shadow-xs ring-1 ring-teal-500/30"
              : "bg-card/90 border-border/80 hover:border-emerald-500/30"
          }`}
        >
          <div className={`size-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${target === "SELF_HOSTED_DOCKER" ? "bg-teal-600 text-white shadow-xs" : "bg-muted text-muted-foreground"}`}>
            <HardDrive className="size-4" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <p className="text-xs font-black text-foreground">Self-Hosted VPS (Docker)</p>
              {target === "SELF_HOSTED_DOCKER" && <CheckCircle2 className="size-3.5 text-teal-500 shrink-0" />}
            </div>
            <p className="text-[10px] text-muted-foreground truncate">DigitalOcean, Hetzner, AWS. Direct Postgres & 100% private local disk</p>
          </div>
        </div>

        {/* Target 3: Railway / Render Container */}
        <div
          onClick={() => {
            setTarget("RAILWAY_CONTAINER");
            setStorage("CLOUDFLARE_R2");
          }}
          className={`p-3 rounded-xl border transition-all duration-150 cursor-pointer flex items-center gap-3 relative ${
            target === "RAILWAY_CONTAINER"
              ? "bg-cyan-500/10 dark:bg-cyan-950/40 border-cyan-500/50 shadow-xs ring-1 ring-cyan-500/30"
              : "bg-card/90 border-border/80 hover:border-emerald-500/30"
          }`}
        >
          <div className={`size-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${target === "RAILWAY_CONTAINER" ? "bg-cyan-600 text-white shadow-xs" : "bg-muted text-muted-foreground"}`}>
            <Server className="size-4" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <p className="text-xs font-black text-foreground">Railway / Render / Coolify</p>
              {target === "RAILWAY_CONTAINER" && <CheckCircle2 className="size-3.5 text-cyan-500 shrink-0" />}
            </div>
            <p className="text-[10px] text-muted-foreground truncate">Containerized deployment with managed database</p>
          </div>
        </div>
      </div>

      {/* Vault Storage Driver Choice */}
      <div className="p-3 rounded-xl bg-card border border-border/80 space-y-1.5 shadow-xs">
        <label className="text-[11px] font-extrabold text-foreground flex items-center gap-1.5">
          <ShieldCheck className="size-3.5 text-emerald-500" /> Document Storage Location
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setStorage("LOCAL_DISK")}
            className={`p-2 rounded-lg border text-left flex items-center gap-2 transition-all cursor-pointer ${
              storage === "LOCAL_DISK"
                ? "bg-emerald-500/10 border-emerald-500/50 text-foreground font-bold"
                : "border-border/60 text-muted-foreground hover:text-foreground"
            }`}
          >
            <Radio className={`size-3.5 ${storage === "LOCAL_DISK" ? "text-emerald-500" : ""}`} />
            <div>
              <p className="text-[11px] font-bold leading-none">Local Server Disk</p>
              <span className="text-[9px] font-mono text-muted-foreground">`/data/vault`</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setStorage("CLOUDFLARE_R2")}
            className={`p-2 rounded-lg border text-left flex items-center gap-2 transition-all cursor-pointer ${
              storage === "CLOUDFLARE_R2"
                ? "bg-emerald-500/10 border-emerald-500/50 text-foreground font-bold"
                : "border-border/60 text-muted-foreground hover:text-foreground"
            }`}
          >
            <Radio className={`size-3.5 ${storage === "CLOUDFLARE_R2" ? "text-emerald-500" : ""}`} />
            <div>
              <p className="text-[11px] font-bold leading-none">Cloud Storage (R2 / S3)</p>
              <span className="text-[9px] font-mono text-muted-foreground">Encrypted Bucket</span>
            </div>
          </button>
        </div>
      </div>

      <div className="pt-1 flex items-center justify-end">
        <Button
          type="submit"
          className="rounded-full text-xs font-extrabold h-9.5 px-6 bg-emerald-600 hover:bg-emerald-500 text-white shadow-xs active:scale-95 transition-all cursor-pointer border-0"
        >
          Continue to Database Setup →
        </Button>
      </div>
    </form>
  );
}
