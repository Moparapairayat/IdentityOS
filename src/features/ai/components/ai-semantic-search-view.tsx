"use client";

import { useState } from "react";
import { Brain, Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { performSemanticSearchAction } from "@/features/ai/actions/ai-actions";

export function AiSemanticSearchView() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<any[]>([]);

  const handleRunSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    setIsSearching(true);
    try {
      const res = await performSemanticSearchAction(searchTerm);
      setResults(res || []);
    } catch (err) {
      console.error("Semantic search failed", err);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="space-y-6 rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
      <div className="border-b border-border/60 pb-3">
        <h3 className="text-lg font-bold flex items-center gap-2 text-primary">
          <Brain className="size-5" />
          Semantic Search Engine & Entity Retrieval
        </h3>
        <p className="text-xs text-muted-foreground">
          Perform context-aware similarity searches across every module in your IdentityOS workspace
        </p>
      </div>

      <form onSubmit={handleRunSearch} className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            placeholder="Enter term or topic (e.g. Python, Machine Learning, AWS)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 text-xs h-9"
          />
        </div>
        <Button type="submit" disabled={isSearching || !searchTerm.trim()} size="sm" className="gap-1 font-semibold">
          <Sparkles className="size-3.5" />
          {isSearching ? "Searching..." : "Semantic Search"}
        </Button>
      </form>

      {results.length > 0 ? (
        <div className="space-y-2.5">
          <span className="text-xs font-bold uppercase text-muted-foreground">Ranked Retrieval Results ({results.length})</span>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {results.map((res, idx) => (
              <div key={idx} className="rounded-xl border border-border/70 p-3.5 bg-muted/20 space-y-1">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-[9px] uppercase font-bold text-primary">
                    {res.type}
                  </Badge>
                  <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                    {res.score}% Match
                  </span>
                </div>
                <h4 className="font-bold text-xs text-foreground">{res.title}</h4>
                <p className="text-[11px] text-muted-foreground">{res.category}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <Brain className="size-8 text-primary/60 mb-2" />
          <p className="text-sm font-medium">Type a search term above to run semantic retrieval across your IdentityOS knowledge graph</p>
        </div>
      )}
    </div>
  );
}
