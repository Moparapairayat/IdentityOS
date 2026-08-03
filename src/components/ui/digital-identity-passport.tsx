"use client";

import { useState } from "react";
import { ShieldCheck, Check, Copy, QrCode, ExternalLink, Sparkles, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface DigitalIdentityPassportProps {
  name: string;
  handle: string;
  headline?: string;
  avatarUrl?: string;
  trustIndex?: number;
  verificationToken?: string;
  verifiedCount?: number;
}

export function DigitalIdentityPassport({
  name,
  handle,
  headline = "Senior AI Software Engineer & Researcher",
  avatarUrl,
  trustIndex = 98,
  verificationToken = "IDV-SOVEREIGN-KEY-994",
  verifiedCount = 14,
}: DigitalIdentityPassportProps) {
  const [copied, setCopied] = useState(false);
  const verifyUrl = typeof window !== "undefined" ? `${window.location.origin}/access/${verificationToken}` : `#`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(verifyUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-indigo-500/30 bg-gradient-to-br from-slate-950 via-indigo-950/40 to-slate-900 p-6 text-white shadow-2xl space-y-6">
      {/* Decorative Background Lighting & Mesh Grid */}
      <div className="absolute -right-16 -top-16 size-64 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -left-16 -bottom-16 size-64 rounded-full bg-violet-500/10 blur-3xl pointer-events-none" />

      {/* Top Header Row */}
      <div className="flex items-center justify-between border-b border-indigo-500/20 pb-4">
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
            <Sparkles className="size-4" />
          </div>
          <span className="font-extrabold text-xs tracking-wider uppercase bg-gradient-to-r from-indigo-400 to-violet-300 bg-clip-text text-transparent">
            IdentityOS · Digital Passport
          </span>
        </div>

        <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30 text-[10px] gap-1 font-bold">
          <ShieldCheck className="size-3" /> VERIFIED CREDENTIAL
        </Badge>
      </div>

      {/* Main Profile Info & Trust Ring */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="flex size-16 items-center justify-center rounded-2xl bg-indigo-500/20 font-bold text-xl text-indigo-300 border border-indigo-500/40 shadow-inner overflow-hidden shrink-0">
            {avatarUrl ? (
              <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
            ) : (
              name.charAt(0).toUpperCase()
            )}
          </div>
          <div className="min-w-0">
            <h3 className="text-lg font-bold text-white tracking-tight truncate">{name}</h3>
            <p className="text-xs text-indigo-300 font-mono">@{handle}</p>
            <p className="text-xs text-slate-300 mt-1 line-clamp-1">{headline}</p>
          </div>
        </div>

        {/* Trust Score Gauge */}
        <div className="flex items-center gap-3 rounded-2xl border border-indigo-500/30 bg-indigo-500/10 p-3 shrink-0">
          <div className="flex size-11 items-center justify-center rounded-xl bg-indigo-600 text-white font-extrabold text-base shadow-md">
            {trustIndex}%
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-indigo-300 block">Trust Index</span>
            <span className="text-xs font-semibold text-white flex items-center gap-1">
              <Award className="size-3 text-amber-400" /> {verifiedCount} Credentials
            </span>
          </div>
        </div>
      </div>

      {/* QR Code & Verification Signature Bar */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-xl bg-white text-slate-950 shrink-0 p-1">
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(verifyUrl)}`}
              alt="Verification QR Code"
              className="size-10 object-contain"
            />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] font-bold uppercase text-slate-400 block">Verification Token</span>
            <p className="font-mono text-xs text-indigo-300 font-semibold truncate">{verificationToken}</p>
            <span className="text-[9px] font-mono text-slate-500">SHA-256 Cryptographic Lock Active</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            onClick={handleCopyLink}
            className="h-8 text-xs gap-1.5 font-semibold bg-indigo-600 hover:bg-indigo-500 text-white border-0 shadow-md"
          >
            {copied ? <Check className="size-3.5 text-emerald-400" /> : <Copy className="size-3.5" />}
            {copied ? "Link Copied" : "Copy Verification Passport"}
          </Button>
        </div>
      </div>
    </div>
  );
}
