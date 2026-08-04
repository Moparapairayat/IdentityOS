"use client";

import { useState, useRef, useEffect } from "react";
import { X, Send, RefreshCw, Zap, ArrowRight, ShieldCheck, UserCheck, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp?: string;
}

export function AiCopilotDock({ userName }: { userName?: string }) {
  const firstName = userName ? userName.split(" ")[0] : "there";
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: `Hi ${firstName}! 👋 I'm your IdentityOS AI Copilot. Ask me anything about your academic degrees, certificates, or profile optimization!`,
      timestamp: "Just now",
    },
  ]);


  const quickPrompts = [
    { label: "Summarize my academic degrees", icon: "🎓" },
    { label: "Check certificate verification status", icon: "📜" },
    { label: "How do I reach 100% profile strength?", icon: "⚡" },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (customQuery?: string) => {
    const queryToSend = customQuery || input.trim();
    if (!queryToSend || loading) return;

    if (!customQuery) setInput("");

    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages((prev) => [...prev, { role: "user", content: queryToSend, timestamp: now }]);
    setLoading(true);

    try {
      const res = await fetch("/api/ai/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: queryToSend }),
      });

      const data = await res.json();
      const reply = data.data?.answer || data.data?.ragAnswer || (data.error ? `Notice: ${data.error}` : "Scanned Knowledge Graph against IdentityOS verified records.");

      setMessages((prev) => [...prev, { role: "assistant", content: reply, timestamp: now }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Apologies, I encountered a temporary issue searching your identity ledger.", timestamp: now },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        /* Next-Gen Floating Trigger Pill Button */
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-3 h-12 px-5 rounded-full bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-teal-500 text-white shadow-2xl shadow-emerald-500/30 border border-emerald-400/40 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
        >
          {/* Animated Glow Aura */}
          <div className="absolute -inset-0.5 rounded-full bg-emerald-400/20 blur-md group-hover:bg-emerald-400/40 transition-all pointer-events-none" />

          <div className="relative flex items-center justify-center size-7.5 rounded-full bg-white/20 text-white shadow-inner">
            <ShieldCheck className="size-4 group-hover:scale-110 transition-transform duration-300" />
            <span className="absolute -top-0.5 -right-0.5 flex size-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
              <span className="relative inline-flex size-2.5 rounded-full bg-emerald-300" />
            </span>
          </div>

          <div className="relative flex items-center gap-2">
            <span className="text-xs font-black tracking-wide text-white">Identity Copilot</span>
          </div>
        </button>
      ) : (
        /* Next-Gen Glassmorphic Floating Chat Drawer Window */
        <div className="w-[360px] sm:w-[400px] rounded-3xl border border-border/80 bg-card/95 backdrop-blur-2xl text-card-foreground shadow-2xl shadow-emerald-950/25 overflow-hidden flex flex-col h-[530px] text-xs animate-in fade-in-0 zoom-in-95 duration-200 transition-all">
          {/* Header styled like Dashboard Total Credentials Card */}
          <div className="flex items-center justify-between border-b border-emerald-700/50 p-4 bg-emerald-800 dark:bg-emerald-900 text-white relative overflow-hidden shadow-md">
            {/* Wavy Ribbon Swirl Background matching Dashboard Total Credentials Card */}
            <svg viewBox="0 0 200 100" className="absolute inset-0 size-full object-cover opacity-45 pointer-events-none" preserveAspectRatio="none">
              {[...Array(14)].map((_, i) => (
                <path
                  key={i}
                  d={`M -30 ${20 + i * 6} C 50 ${-15 + i * 2.5}, 120 ${100 + i * 3}, 230 ${10 + i * 7}`}
                  fill="none"
                  stroke={`rgba(255, 255, 255, ${0.05 + (i % 6) * 0.035})`}
                  strokeWidth={1.4 + i * 0.25}
                />
              ))}
            </svg>

            <div className="relative z-10 flex items-center gap-3">
              <div className="relative flex size-10 items-center justify-center rounded-2xl bg-white/15 text-white shadow-md border border-white/20">
                <ShieldCheck className="size-5" />
                <span className="absolute -top-0.5 -right-0.5 flex size-2.5">
                  <span className="relative inline-flex size-2.5 rounded-full bg-emerald-300" />
                </span>
              </div>
              <div className="text-left">
                <div className="flex items-center gap-2">
                  <h4 className="font-black text-xs text-white tracking-tight">IdentityOS Copilot</h4>
                </div>
                <span className="text-[10px] text-emerald-100/80 font-medium flex items-center gap-1 mt-0.5">
                  <CheckCircle2 className="size-3 text-emerald-300" /> Verified Identity Companion
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="relative z-10 flex size-8 items-center justify-center rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
            >
              <X className="size-4" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/20">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex gap-2.5 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                {msg.role === "assistant" && (
                  <div className="flex size-8 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 shrink-0 shadow-xs mt-0.5">
                    <UserCheck className="size-4.5" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl p-3.5 leading-relaxed text-xs shadow-xs transition-all ${
                    msg.role === "user"
                      ? "bg-gradient-to-br from-emerald-600 via-teal-600 to-emerald-700 text-white rounded-tr-xs font-medium shadow-md shadow-emerald-950/20"
                      : "bg-card/95 text-foreground border border-border/80 rounded-tl-xs shadow-xs"
                  }`}
                >
                  <p className="whitespace-pre-wrap text-[12px]">{msg.content}</p>
                  {msg.timestamp && (
                    <span
                      className={`block text-[9px] font-mono mt-1.5 ${
                        msg.role === "user" ? "text-emerald-100/80 text-right" : "text-muted-foreground"
                      }`}
                    >
                      {msg.timestamp}
                    </span>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold text-[11px] p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 animate-pulse">
                <RefreshCw className="size-3.5 animate-spin" />
                <span>Searching identity ledger records...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestion Action Chips */}
          {messages.length < 4 && !loading && (
            <div className="px-4 py-3 border-t border-border/60 bg-card/95 backdrop-blur-md space-y-2">
              <span className="text-[10px] font-black text-muted-foreground flex items-center gap-1.5 uppercase tracking-wider">
                <Zap className="size-3 text-amber-500" /> Suggested Actions:
              </span>
              <div className="flex flex-col gap-1.5">
                {quickPrompts.map((prompt, pIdx) => (
                  <button
                    key={pIdx}
                    type="button"
                    onClick={() => handleSend(`${prompt.icon} ${prompt.label}`)}
                    className="group text-xs font-semibold text-foreground text-left px-3.5 py-2.5 rounded-2xl bg-muted/40 hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 border border-border/70 hover:border-emerald-500/40 transition-all duration-200 cursor-pointer flex items-center justify-between active:scale-98 shadow-2xs"
                  >
                    <span className="truncate flex items-center gap-2">
                      <span className="text-sm">{prompt.icon}</span>
                      <span className="text-[11.5px] font-medium">{prompt.label}</span>
                    </span>
                    <ArrowRight className="size-3.5 text-muted-foreground group-hover:text-emerald-500 group-hover:translate-x-1 transition-all shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Next-Gen Capsule Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3.5 border-t border-border/80 flex items-center gap-2 bg-card/95 backdrop-blur-md"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Copilot about your records..."
              className="h-10 text-xs flex-1 rounded-2xl bg-muted/30 border-border/80 focus-visible:ring-2 focus-visible:ring-emerald-500/40 focus-visible:border-emerald-500"
            />
            <Button
              type="submit"
              disabled={loading || !input.trim()}
              size="icon"
              className="size-10 rounded-2xl shrink-0 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-md shadow-emerald-500/25 border-0 cursor-pointer disabled:opacity-40 transition-all duration-200 active:scale-95"
            >
              <Send className="size-4" />
            </Button>
          </form>
        </div>
      )}
    </div>
  );
}
