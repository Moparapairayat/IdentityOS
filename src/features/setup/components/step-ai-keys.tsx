"use client";

import { useState } from "react";
import { Cpu, Bot, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export interface AiKeysFormData {
  groqApiKey: string;
  geminiApiKey: string;
}

export function StepAiKeys({
  initialData,
  onNext,
  onBack,
}: {
  initialData: AiKeysFormData;
  onNext: (data: AiKeysFormData) => void;
  onBack: () => void;
}) {
  const [formData, setFormData] = useState<AiKeysFormData>(initialData);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5 animate-in fade-in-50 duration-200">
      <div className="text-center space-y-1">
        <div className="inline-flex items-center justify-center size-10 rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 shadow-inner">
          <Cpu className="size-5" />
        </div>
        <h2 className="text-lg font-black text-foreground tracking-tight">Connect AI Companion (Optional)</h2>
        <p className="text-[11px] text-muted-foreground max-w-xs mx-auto leading-tight">
          Add free API keys for fast conversational chat and document scanning, or skip to use offline mode.
        </p>
      </div>

      <div className="space-y-2.5">
        {/* Groq Key */}
        <div className="p-3 rounded-xl bg-card border border-border/80 space-y-1.5 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Zap className="size-3.5 text-emerald-500" />
              <label className="text-xs font-bold text-foreground">Groq API Key (Llama 3.3 70B)</label>
            </div>
            <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              100% Free · Fast Chat
            </span>
          </div>
          <Input
            type="password"
            placeholder="gsk_..."
            value={formData.groqApiKey}
            onChange={(e) => setFormData({ ...formData, groqApiKey: e.target.value })}
            className="h-8 rounded-lg text-xs font-mono"
          />
          <p className="text-[9px] text-muted-foreground">Powers fast, natural identity copilot chat (~500 tokens/sec).</p>
        </div>

        {/* Gemini Key */}
        <div className="p-3 rounded-xl bg-card border border-border/80 space-y-1.5 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Bot className="size-3.5 text-teal-500" />
              <label className="text-xs font-bold text-foreground">Google Gemini API Key</label>
            </div>
            <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-teal-500/15 text-teal-600 dark:text-teal-400 border border-teal-500/20">
              Free Vision Scanner
            </span>
          </div>
          <Input
            type="password"
            placeholder="AIzaSy..."
            value={formData.geminiApiKey}
            onChange={(e) => setFormData({ ...formData, geminiApiKey: e.target.value })}
            className="h-8 rounded-lg text-xs font-mono"
          />
          <p className="text-[9px] text-muted-foreground">Scans certificates and passports into raw verified data.</p>
        </div>

        {/* Local RAG Notice */}
        <div className="p-2.5 rounded-lg bg-muted/50 border border-border/60 flex items-start gap-2">
          <ShieldCheck className="size-3.5 text-emerald-500 shrink-0 mt-0.5" />
          <p className="text-[10px] text-muted-foreground leading-tight">
            <strong className="text-foreground font-semibold">Offline Mode Available:</strong> If left empty, IdentityOS automatically uses its <strong>Smart Local RAG Engine</strong> for 100% offline database answers.
          </p>
        </div>
      </div>

      <div className="pt-1 flex items-center justify-between gap-3">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onBack}
          className="rounded-full text-xs h-9.5 border-border/80 px-4"
        >
          ← Back
        </Button>

        <Button
          type="submit"
          className="rounded-full text-xs font-extrabold h-9.5 px-6 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-md shadow-emerald-500/20"
        >
          Initialize Workspace →
        </Button>
      </div>
    </form>
  );
}
