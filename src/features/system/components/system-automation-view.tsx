"use client";

import { useState } from "react";
import { Zap, Plus, CheckCircle2, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { createAutomationRuleAction } from "@/features/system/actions/system-actions";

interface SystemAutomationViewProps {
  rules: any[];
  onRefresh: () => void;
}

export function SystemAutomationView({ rules, onRefresh }: SystemAutomationViewProps) {
  const [ruleName, setRuleName] = useState("");
  const [triggerEvent, setTriggerEvent] = useState("CERTIFICATE_EXPIRING");
  const [actionType, setActionType] = useState("SEND_EMAIL_NOTIFICATION");
  const [isCreating, setIsCreating] = useState(false);

  const handleCreateRule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ruleName.trim()) return;

    setIsCreating(true);
    try {
      await createAutomationRuleAction({
        name: ruleName,
        triggerEvent,
        actionType,
        isActive: true,
      });
      setRuleName("");
      onRefresh();
    } catch (err) {
      console.error("Failed to create automation rule", err);
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-border/60 pb-3">
        <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
          <Zap className="size-5 text-amber-500" />
          Automation Center & Smart Workflow Rules
        </h3>
        <p className="text-xs text-muted-foreground">
          Create automated "If This Then That" rules for certificate expiration alerts, research notifications, and background backups
        </p>
      </div>

      {/* Create Form */}
      <form onSubmit={handleCreateRule} className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-4">
        <h4 className="font-bold text-sm text-foreground">Create Smart Automation Rule</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="text-xs font-semibold text-foreground mb-1 block">Rule Name</label>
            <Input
              placeholder="e.g. Alert on Certificate Expiry"
              value={ruleName}
              onChange={(e) => setRuleName(e.target.value)}
              required
              className="text-xs h-9"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-foreground mb-1 block">Trigger Event</label>
            <select
              value={triggerEvent}
              onChange={(e) => setTriggerEvent(e.target.value)}
              className="w-full rounded-xl border border-border bg-background p-2 text-xs h-9"
            >
              <option value="CERTIFICATE_EXPIRING">Certificate Expiring (30 Days)</option>
              <option value="SHARE_LINK_ACCESSED">Share Link Accessed</option>
              <option value="NEW_RESEARCH_ADDED">New Research Paper Added</option>
              <option value="SCHEDULED_BACKUP_TIME">Scheduled Backup Trigger</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-foreground mb-1 block">Action</label>
            <select
              value={actionType}
              onChange={(e) => setActionType(e.target.value)}
              className="w-full rounded-xl border border-border bg-background p-2 text-xs h-9"
            >
              <option value="SEND_EMAIL_NOTIFICATION">Send Email Notification</option>
              <option value="REBUILD_KNOWLEDGE_GRAPH">Rebuild AI Knowledge Graph</option>
              <option value="CREATE_ENCRYPTED_BACKUP">Create Encrypted Backup</option>
              <option value="DISPATCH_OUTGOING_WEBHOOK">Dispatch Outgoing Webhook</option>
            </select>
          </div>
        </div>

        <Button type="submit" disabled={isCreating || !ruleName.trim()} size="sm" className="gap-1.5 font-semibold">
          <Plus className="size-4" /> Create Automation Rule
        </Button>
      </form>

      {/* Rules List */}
      <div className="space-y-3">
        <span className="text-xs font-bold uppercase text-muted-foreground">Active Automation Rules ({rules.length})</span>
        {rules.length === 0 ? (
          <div className="rounded-xl border border-dashed p-8 text-center text-xs text-muted-foreground">
            No automation rules created yet.
          </div>
        ) : (
          rules.map((rule) => (
            <div key={rule.id} className="rounded-xl border border-border bg-card p-4 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-sm text-foreground">{rule.name}</h4>
                <p className="text-xs text-muted-foreground">
                  Trigger: <span className="font-mono text-primary font-semibold">{rule.triggerEvent}</span> ➔ Action: <span className="font-mono text-amber-500 font-semibold">{rule.actionType}</span>
                </p>
              </div>
              <Badge variant="default" className="bg-emerald-600 text-white text-[10px]">
                ACTIVE
              </Badge>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
