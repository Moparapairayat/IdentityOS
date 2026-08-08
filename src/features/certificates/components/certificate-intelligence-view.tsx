"use client";

import { useState, useEffect, useCallback } from "react";
import { Award, Sparkles, ShieldCheck, Upload, CheckCircle2, AlertTriangle, Cpu, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  analyzeCertificateTrustScoreAction,
  parseCertificateDocumentAction,
} from "@/features/certificates/actions/certificate-actions";

export function CertificateIntelligenceView() {
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [trustData, setTrustData] = useState<any | null>(null);
  const [parsedCert, setParsedCert] = useState<any | null>(null);

  const handleRunTrustAudit = useCallback(async () => {
    setIsAnalyzing(true);
    try {
      const res = await analyzeCertificateTrustScoreAction();
      setTrustData(res);
    } catch (err) {
      console.error("Trust audit failed", err);
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  useEffect(() => {
    handleRunTrustAudit();
  }, [handleRunTrustAudit]);

  const handleParseMockPDF = async () => {
    try {
      const res = await parseCertificateDocumentAction("Sample PDF Credential");
      setParsedCert(res);
    } catch (err) {
      console.error("Parse PDF failed", err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-border/60 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
            <Award className="size-5 text-purple-500" />
            AI Credential Intelligence & Trust Engine
          </h3>
          <p className="text-xs text-muted-foreground">
            OCR Document Auto-Parsing, Trust Score Calculation %, Issuer Reputation, and Expiry Reminders
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button onClick={handleParseMockPDF} variant="outline" size="sm" className="gap-1 text-xs">
            <Upload className="size-3.5" /> Smart OCR PDF Parser
          </Button>
          <Button onClick={handleRunTrustAudit} disabled={isAnalyzing} size="sm" className="gap-1.5 font-semibold text-xs">
            <Sparkles className="size-3.5" /> {isAnalyzing ? "Auditing Credentials..." : "Run Trust Audit"}
          </Button>
        </div>
      </div>

      {/* OCR Document Parser Output */}
      {parsedCert && (
        <div className="rounded-2xl border border-purple-500/30 bg-purple-500/5 p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <Badge variant="default" className="bg-purple-600 text-white text-[10px]">
              OCR SMART AUTO-FILL ({parsedCert.confidenceScore}% Confidence)
            </Badge>
            <span className="text-xs font-mono font-bold text-purple-500">ID: {parsedCert.parsedCredentialId}</span>
          </div>

          <div>
            <h4 className="font-bold text-sm text-foreground">{parsedCert.parsedTitle}</h4>
            <p className="text-xs text-muted-foreground">Issued by <span className="font-semibold text-foreground">{parsedCert.parsedIssuer}</span></p>
          </div>

          <div className="space-y-1 border-t border-border/60 pt-2">
            <span className="text-[10px] font-bold uppercase text-muted-foreground block">Extracted Skills & Tech Stack</span>
            <div className="flex flex-wrap gap-1">
              {parsedCert.parsedSkills.map((s: string, idx: number) => (
                <Badge key={idx} variant="secondary" className="text-[9px]">
                  {s}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Trust Audit Results */}
      {trustData ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <span className="text-xs font-semibold text-muted-foreground">Credential Trust Score</span>
              <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">{trustData.trustScore}%</p>
              <p className="text-[11px] text-muted-foreground">Cryptographically verified</p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <span className="text-xs font-semibold text-muted-foreground">Evidence Score</span>
              <p className="text-2xl font-extrabold text-primary mt-1">{trustData.evidenceScore}%</p>
              <p className="text-[11px] text-muted-foreground">Backed by PDF credentials</p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <span className="text-xs font-semibold text-muted-foreground">Issuer Reputation</span>
              <p className="text-xs font-bold text-foreground mt-2 leading-relaxed">{trustData.issuerReputation}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-10 rounded-2xl border border-dashed border-border bg-card text-center">
          <Award className="size-8 text-purple-500/60 mb-2" />
          <p className="text-sm font-medium">Click "Run Trust Audit" to evaluate credential verification status and reputation scores</p>
        </div>
      )}
    </div>
  );
}
