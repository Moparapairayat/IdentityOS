"use client";

import { CheckCircle2, ArrowRight, Copy, Check, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function StepSuccess({
  rootProofHash,
  adminHandle,
  redirectUrl,
}: {
  rootProofHash: string;
  adminHandle: string;
  redirectUrl: string;
}) {
  const [copied, setCopied] = useState(false);

  const copyHash = () => {
    navigator.clipboard.writeText(rootProofHash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-5 text-center animate-in fade-in-50 duration-200">
      <div className="inline-flex items-center justify-center size-12 rounded-full bg-emerald-500/15 text-emerald-500 ring-4 ring-emerald-500/10">
        <CheckCircle2 className="size-6" />
      </div>

      <div className="space-y-1">
        <h2 className="text-xl font-bold text-foreground">All done!</h2>
        <p className="text-[13px] text-muted-foreground">
          Your workspace is ready. Welcome, <span className="font-mono text-foreground">@{adminHandle}</span>.
        </p>
      </div>

      {/* Root Proof */}
      <div className="p-3.5 rounded-xl bg-muted/60 border border-border text-left space-y-2">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="size-3.5 text-emerald-500" />
          <p className="text-[11px] font-semibold text-foreground">Root Verification Hash</p>
        </div>
        <div className="flex items-center gap-2 p-2 rounded-lg bg-background border border-border">
          <code className="text-[10px] font-mono text-muted-foreground truncate flex-1">{rootProofHash}</code>
          <button type="button" onClick={copyHash} className="p-1 rounded hover:bg-muted cursor-pointer shrink-0">
            {copied ? <Check className="size-3.5 text-emerald-500" /> : <Copy className="size-3.5 text-muted-foreground" />}
          </button>
        </div>
        <p className="text-[10px] text-muted-foreground">Save this hash — it's proof that you created this workspace.</p>
      </div>

      <Button
        type="button"
        onClick={() => { window.location.href = redirectUrl; }}
        className="w-full h-10 rounded-full font-semibold text-sm gap-2 bg-emerald-600 hover:bg-emerald-500 text-white border-0"
      >
        Open Dashboard <ArrowRight className="size-4" />
      </Button>
    </div>
  );
}
