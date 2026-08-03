"use client";

import { useState } from "react";
import { Bot, X, Send, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export function AiCopilotDock() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I am your IdentityOS workspace assistant. How can I help you manage your records, certificates, or analytics today?",
    },
  ]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setLoading(true);

    try {
      const res = await fetch("/api/ai/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: userMessage }),
      });

      const data = await res.json();
      const reply = data.data?.answer || "Processed query against IdentityOS records.";

      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Apologies, encountered an issue processing your query." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {!isOpen ? (
        <Button
          onClick={() => setIsOpen(true)}
          className="h-11 rounded-full px-4.5 font-semibold shadow-md gap-2.5 bg-card hover:bg-muted text-foreground border border-border transition-all hover:shadow-lg cursor-pointer"
        >
          <Bot className="size-4 text-emerald-600 dark:text-emerald-400" />
          <span className="text-xs font-semibold">Assistant</span>
        </Button>
      ) : (
        <div className="w-80 sm:w-96 rounded-2xl border border-border bg-card shadow-2xl overflow-hidden flex flex-col h-[440px] text-xs">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border p-3.5 bg-muted/40">
            <div className="flex items-center gap-2.5">
              <div className="flex size-7 items-center justify-center rounded-lg bg-emerald-700 text-white font-bold">
                <Bot className="size-4" />
              </div>
              <div>
                <h4 className="font-bold text-foreground">IdentityOS Assistant</h4>
                <span className="text-[10px] text-muted-foreground font-medium block">Workspace Knowledge Assistant</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-foreground cursor-pointer">
              <X className="size-4" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.role === "assistant" && (
                  <div className="flex size-6 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0">
                    <Bot className="size-3.5" />
                  </div>
                )}
                <div
                  className={`max-w-[82%] rounded-2xl p-3 leading-relaxed ${
                    msg.role === "user"
                      ? "bg-emerald-700 text-white rounded-br-none font-medium"
                      : "bg-muted/50 text-foreground border border-border/80 rounded-bl-none"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-muted-foreground font-mono text-[10px]">
                <RefreshCw className="size-3 animate-spin text-emerald-600" /> Searching system records...
              </div>
            )}
          </div>

          {/* Input Box */}
          <form onSubmit={handleSend} className="p-3 border-t border-border flex items-center gap-2 bg-card">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask assistant..."
              className="h-9 text-xs flex-1 rounded-xl"
            />
            <Button type="submit" disabled={loading || !input.trim()} size="icon" className="size-9 rounded-xl shrink-0 bg-emerald-700 hover:bg-emerald-800 text-white">
              <Send className="size-4" />
            </Button>
          </form>
        </div>
      )}
    </div>
  );
}
