"use client";

import { useState } from "react";
import { Bot, Sparkles, X, Send, User, ChevronUp, RefreshCw } from "lucide-react";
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
      content: "Hello! I am your IdentityOS Personal AI Assistant powered by Google Gemini 2.5. Ask me anything about your certificates, research, skills, or portfolio!",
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
      const reply = data.data?.answer || "Processed query against IdentityOS Knowledge Graph.";

      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Apologies, encountered an error querying the AI engine." },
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
          className="h-12 rounded-full px-5 font-bold shadow-2xl gap-2 bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white border border-indigo-400/30 transition-all hover:scale-105"
        >
          <Bot className="size-5 text-indigo-200" />
          <span>AI Copilot</span>
          <Sparkles className="size-4 text-amber-300 animate-pulse" />
        </Button>
      ) : (
        <div className="w-80 sm:w-96 rounded-3xl border border-indigo-500/30 bg-card/95 backdrop-blur-xl shadow-2xl overflow-hidden flex flex-col h-[460px] text-xs">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border/80 p-3.5 bg-gradient-to-r from-indigo-600/10 via-card to-card">
            <div className="flex items-center gap-2">
              <div className="flex size-7 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <Bot className="size-4" />
              </div>
              <div>
                <h4 className="font-bold text-foreground flex items-center gap-1">
                  IdentityOS AI Copilot <Sparkles className="size-3 text-amber-500" />
                </h4>
                <span className="text-[10px] text-emerald-500 font-semibold block">Google Gemini 2.5 Active</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-foreground">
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
                  <div className="flex size-6 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-500 shrink-0">
                    <Bot className="size-3.5" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl p-3 leading-relaxed ${
                    msg.role === "user"
                      ? "bg-indigo-600 text-white rounded-br-none"
                      : "bg-muted/60 text-foreground border border-border/60 rounded-bl-none"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-muted-foreground font-mono text-[10px]">
                <RefreshCw className="size-3 animate-spin text-indigo-500" /> Querying Gemini 2.5 RAG...
              </div>
            )}
          </div>

          {/* Input Box */}
          <form onSubmit={handleSend} className="p-3 border-t border-border/80 flex items-center gap-2 bg-card">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask AI Copilot..."
              className="h-9 text-xs flex-1 rounded-xl"
            />
            <Button type="submit" disabled={loading || !input.trim()} size="icon" className="size-9 rounded-xl shrink-0">
              <Send className="size-4" />
            </Button>
          </form>
        </div>
      )}
    </div>
  );
}
