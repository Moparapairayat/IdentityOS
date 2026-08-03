"use client";

import { useState } from "react";
import { Bot, Sparkles, Send, Brain, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { queryPersonalAiAssistantAction } from "@/features/ai/actions/ai-actions";

export function AiAssistantChatView() {
  const [inputQuery, setInputQuery] = useState("");
  const [isQuerying, setIsQuerying] = useState(false);
  const [messages, setMessages] = useState<
    { sender: "user" | "ai"; text: string; matchedItems?: any[]; confidence?: number }[]
  >([
    {
      sender: "ai",
      text: "Hello! I am your IdentityOS Personal AI Assistant. Ask me anything about your skills, projects, certificates, research publications, or share links.",
    },
  ]);

  const presetQueries = [
    "Show all AI certificates.",
    "Which projects use PostgreSQL?",
    "Which research papers support Machine Learning?",
    "Show documents shared with universities.",
  ];

  const handleSendQuery = async (queryText?: string) => {
    const text = queryText || inputQuery;
    if (!text.trim()) return;

    setInputQuery("");
    setMessages((prev) => [...prev, { sender: "user", text }]);
    setIsQuerying(true);

    try {
      const res = await queryPersonalAiAssistantAction(text);
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: res.answer,
          matchedItems: res.matchedItems,
          confidence: res.confidence,
        },
      ]);
    } catch (err) {
      console.error("AI Query failed", err);
    } finally {
      setIsQuerying(false);
    }
  };

  return (
    <div className="space-y-4 rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
      <div className="flex items-center justify-between border-b border-border/60 pb-3">
        <h3 className="text-base font-bold flex items-center gap-2 text-primary">
          <Bot className="size-5" /> Personal Natural Language AI Assistant
        </h3>
        <Badge variant="outline" className="text-xs font-mono text-primary">
          Context Aware Engine
        </Badge>
      </div>

      {/* Preset Query Chips */}
      <div className="flex flex-wrap gap-1.5 pt-1">
        {presetQueries.map((q, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleSendQuery(q)}
            className="text-xs font-semibold px-3 py-1 rounded-xl border border-border bg-muted/30 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all"
          >
            💬 {q}
          </button>
        ))}
      </div>

      {/* Chat Messages */}
      <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex flex-col ${m.sender === "user" ? "items-end" : "items-start"}`}
          >
            <div
              className={`rounded-2xl p-3.5 max-w-xl text-xs leading-relaxed ${
                m.sender === "user"
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "bg-muted/40 border border-border text-foreground"
              }`}
            >
              <p>{m.text}</p>

              {m.matchedItems && m.matchedItems.length > 0 && (
                <div className="mt-2.5 space-y-1.5 border-t border-border/60 pt-2">
                  <span className="text-[10px] uppercase font-bold text-primary">Matched Identity Nodes ({m.confidence}% Confidence):</span>
                  {m.matchedItems.map((item, i) => (
                    <div key={i} className="rounded-lg border border-border/40 bg-card p-2 text-[11px] font-semibold text-foreground">
                      {item.title} {item.issuer ? `(${item.issuer})` : ""}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendQuery();
        }}
        className="flex items-center gap-2 pt-2 border-t border-border/60"
      >
        <Input
          placeholder="Ask your Personal AI Assistant anything..."
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          className="text-xs h-9"
        />
        <Button type="submit" disabled={isQuerying || !inputQuery.trim()} size="sm" className="gap-1 font-semibold">
          <Send className="size-3.5" /> Ask
        </Button>
      </form>
    </div>
  );
}
