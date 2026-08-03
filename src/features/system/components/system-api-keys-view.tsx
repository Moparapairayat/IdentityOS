"use client";

import { useState } from "react";
import { Key, Plus, Trash2, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { createSystemApiKeyAction, deleteSystemApiKeyAction } from "@/features/system/actions/system-actions";

interface SystemApiKeysViewProps {
  apiKeys: any[];
  onRefresh: () => void;
}

export function SystemApiKeysView({ apiKeys, onRefresh }: SystemApiKeysViewProps) {
  const [keyName, setKeyName] = useState("");
  const [newRawKey, setNewRawKey] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCreateKey = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyName.trim()) return;

    setIsCreating(true);
    try {
      const res = await createSystemApiKeyAction({ name: keyName, expiresInDays: 90 });
      setNewRawKey(res.data.rawKey);
      setKeyName("");
      onRefresh();
    } catch (err) {
      console.error("Create API Key failed", err);
    } finally {
      setIsCreating(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Revoke this API Key immediately?")) {
      await deleteSystemApiKeyAction(id);
      onRefresh();
    }
  };

  const handleCopyKey = () => {
    if (newRawKey) {
      navigator.clipboard.writeText(newRawKey);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-border/60 pb-3">
        <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
          <Key className="size-5 text-primary" />
          Developer API Center & Access Keys
        </h3>
        <p className="text-xs text-muted-foreground">
          Generate secure REST API Bearer tokens for external system programmatic access
        </p>
      </div>

      {/* Raw Key Display Modal/Notice */}
      {newRawKey && (
        <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 space-y-2">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase block">
            API Key Generated — Copy Now (Only Shown Once)
          </span>
          <div className="flex items-center gap-2">
            <code className="flex-1 rounded-xl bg-background border p-2.5 font-mono text-xs text-primary font-bold">
              {newRawKey}
            </code>
            <Button size="sm" onClick={handleCopyKey} className="gap-1">
              {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
              {copied ? "Copied" : "Copy"}
            </Button>
          </div>
        </div>
      )}

      <form onSubmit={handleCreateKey} className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
        <h4 className="font-bold text-sm text-foreground">Create New API Token</h4>
        <div className="flex items-center gap-3">
          <Input
            placeholder="API Key Identifier (e.g. Mobile App Backend)"
            value={keyName}
            onChange={(e) => setKeyName(e.target.value)}
            required
            className="text-xs h-9"
          />
          <Button type="submit" disabled={isCreating || !keyName.trim()} size="sm" className="gap-1.5 font-semibold shrink-0">
            <Plus className="size-4" /> Generate API Key
          </Button>
        </div>
      </form>

      <div className="space-y-3">
        <span className="text-xs font-bold uppercase text-muted-foreground">Active API Keys ({apiKeys.length})</span>
        {apiKeys.length === 0 ? (
          <div className="rounded-xl border border-dashed p-8 text-center text-xs text-muted-foreground">
            No API Keys generated yet.
          </div>
        ) : (
          apiKeys.map((k) => (
            <div key={k.id} className="rounded-xl border border-border bg-card p-4 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-sm text-foreground">{k.name}</h4>
                <p className="text-xs font-mono text-muted-foreground">Prefix: {k.prefix}...</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="default" className="bg-emerald-600 text-white text-[10px]">
                  ACTIVE
                </Badge>
                <Button variant="ghost" size="icon" onClick={() => handleDelete(k.id)} className="size-8 text-destructive">
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
