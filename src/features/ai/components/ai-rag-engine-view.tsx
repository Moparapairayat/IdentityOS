"use client";

import { useState } from "react";
import { Brain, Search, Sparkles, CheckCircle2, FileText, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { runRagHybridSearchAction } from "@/features/ai/actions/ai-actions";

export function AiRagEngineView() {
  const [query, setQuery]       = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult]     = useState<any | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setIsLoading(true);
    try {
      const res = await runRagHybridSearchAction(query);
      setResult(res);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <Brain className="size-5 text-indigo-500" />
          <h3 className="text-base font-bold text-foreground">RAG Hybrid Search Engine</h3>
        </div>
        <p className="text-xs text-muted-foreground">
          Retrieval Augmented Generation over your academic, certificates, research, projects, skills, vault & share packages.
        </p>

        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask anything about your identity, certificates, code stack, or research..."
              className="pl-9 h-9 text-xs"
            />
          </div>
          <Button type="submit" disabled={isLoading || !query.trim()} size="sm" className="gap-1.5 font-semibold text-xs bg-indigo-600 hover:bg-indigo-700 text-white">
            <Zap className="size-3.5" />
            {isLoading ? "Retrieving..." : "Run RAG Retrieval"}
          </Button>
        </form>
      </div>

      {/* RAG Results */}
      {result && (
        <div className="space-y-4">
          {/* Answer Card */}
          <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-5 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-indigo-500 uppercase flex items-center gap-1">
                <Sparkles className="size-3" /> RAG Synthesized Answer
              </span>
              <Badge variant="outline" className="text-[10px] font-mono">
                {result.confidenceScore}% Confidence
              </Badge>
            </div>
            <p className="text-xs font-medium text-foreground leading-relaxed">{result.ragAnswer}</p>
          </div>

          {/* Retrieved Evidence Citations */}
          {result.retrievedItems && result.retrievedItems.length > 0 && (
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
              <h4 className="text-xs font-bold text-foreground flex items-center gap-2">
                <FileText className="size-4 text-emerald-500" />
                Retrieved Context & Citation Sources ({result.retrievedCount})
              </h4>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {result.retrievedItems.map((item: any) => (
                  <div key={item.id} className="p-3 rounded-xl border border-border/60 bg-muted/20 space-y-1">
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="text-[9px] font-bold text-indigo-500">
                        {item.scope}
                      </Badge>
                      <span className="text-[9px] font-mono text-muted-foreground">{item.citation}</span>
                    </div>
                    <p className="text-xs font-bold text-foreground">{item.title}</p>
                    <p className="text-[11px] text-muted-foreground">{item.snippet}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {!result && !isLoading && (
        <div className="flex flex-col items-center justify-center py-12 rounded-2xl border border-dashed border-border bg-card text-center">
          <Brain className="size-10 text-indigo-500/40 mb-3" />
          <p className="text-sm font-bold">RAG Retrieval Augmented Search</p>
          <p className="text-xs text-muted-foreground mt-1 max-w-xs">
            Type any question or keyword above to run hybrid RAG retrieval across your entire personal knowledge graph.
          </p>
        </div>
      )}
    </div>
  );
}
