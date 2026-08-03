"use client";

import { useState } from "react";
import { Webhook, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { createSystemWebhookAction, deleteSystemWebhookAction } from "@/features/system/actions/system-actions";

interface SystemWebhooksViewProps {
  webhooks: any[];
  onRefresh: () => void;
}

export function SystemWebhooksView({ webhooks, onRefresh }: SystemWebhooksViewProps) {
  const [name, setName] = useState("");
  const [targetUrl, setTargetUrl] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const handleCreateWebhook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !targetUrl.trim()) return;

    setIsCreating(true);
    try {
      await createSystemWebhookAction({
        name,
        targetUrl,
        events: ["share.link.accessed", "certificate.added"],
        isActive: true,
      });
      setName("");
      setTargetUrl("");
      onRefresh();
    } catch (err) {
      console.error("Create Webhook failed", err);
    } finally {
      setIsCreating(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this webhook endpoint?")) {
      await deleteSystemWebhookAction(id);
      onRefresh();
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-border/60 pb-3">
        <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
          <Webhook className="size-5 text-primary" />
          Outgoing & Incoming Webhooks Dispatcher
        </h3>
        <p className="text-xs text-muted-foreground">
          Configure HTTP Webhooks with signed payloads for external notification integration
        </p>
      </div>

      <form onSubmit={handleCreateWebhook} className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
        <h4 className="font-bold text-sm text-foreground">Register New Webhook Endpoint</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input placeholder="Webhook Name (e.g. Slack Dispatcher)" value={name} onChange={(e) => setName(e.target.value)} required className="text-xs h-9" />
          <Input placeholder="Target URL (e.g. https://api.myorg.com/webhooks)" value={targetUrl} onChange={(e) => setTargetUrl(e.target.value)} required className="text-xs h-9" />
        </div>
        <Button type="submit" disabled={isCreating || !name.trim()} size="sm" className="gap-1.5 font-semibold">
          <Plus className="size-4" /> Create Webhook Endpoint
        </Button>
      </form>

      <div className="space-y-3">
        <span className="text-xs font-bold uppercase text-muted-foreground">Active Webhooks ({webhooks.length})</span>
        {webhooks.length === 0 ? (
          <div className="rounded-xl border border-dashed p-8 text-center text-xs text-muted-foreground">
            No Webhooks configured yet.
          </div>
        ) : (
          webhooks.map((w) => (
            <div key={w.id} className="rounded-xl border border-border bg-card p-4 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-sm text-foreground">{w.name}</h4>
                <p className="text-xs font-mono text-primary truncate max-w-md">{w.targetUrl}</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="default" className="bg-emerald-600 text-white text-[10px]">
                  ACTIVE
                </Badge>
                <Button variant="ghost" size="icon" onClick={() => handleDelete(w.id)} className="size-8 text-destructive">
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
