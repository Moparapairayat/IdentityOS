"use client";

import { useState } from "react";
import { Brain, Sparkles, GraduationCap, Award, BookOpen, CheckCircle2, FileText, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { analyzeTranscriptDataAction, parseTranscriptDocumentAction } from "@/features/academic/actions/academic-actions";

export function AcademicTranscriptAnalyzerView() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any | null>(null);
  const [parsedDoc, setParsedDoc] = useState<any | null>(null);

  const handleRunAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const res = await analyzeTranscriptDataAction();
      setAnalysis(res);
    } catch (err) {
      console.error("Transcript analysis failed", err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleParseMockDoc = async () => {
    try {
      const res = await parseTranscriptDocumentAction("Sample PDF Text");
      setParsedDoc(res);
    } catch (err) {
      console.error("Parse doc failed", err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-border/60 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
            <Brain className="size-5 text-primary" />
            AI Transcript Analyzer & Document Intelligence
          </h3>
          <p className="text-xs text-muted-foreground">
            Evaluates CGPA trends, grade distributions, graduation readiness %, and strong subject clusters
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button onClick={handleParseMockDoc} variant="outline" size="sm" className="gap-1 text-xs">
            <Upload className="size-3.5" /> Smart Import PDF
          </Button>
          <Button onClick={handleRunAnalysis} disabled={isAnalyzing} size="sm" className="gap-1.5 font-semibold text-xs">
            <Sparkles className="size-3.5" /> {isAnalyzing ? "Analyzing Transcripts..." : "Run AI Analysis"}
          </Button>
        </div>
      </div>

      {/* Smart Import Results */}
      {parsedDoc && (
        <div className="rounded-2xl border border-primary/30 bg-primary/5 p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <Badge variant="default" className="bg-primary text-primary-foreground text-[10px]">
              DOCUMENT PARSER ({parsedDoc.confidenceScore}% Confidence)
            </Badge>
            <span className="text-xs font-mono font-bold text-primary">CGPA: {parsedDoc.parsedCgpa} / {parsedDoc.parsedScale}</span>
          </div>

          <div>
            <h4 className="font-bold text-sm text-foreground">{parsedDoc.parsedProgram}</h4>
            <p className="text-xs text-muted-foreground">{parsedDoc.parsedInstitution} • {parsedDoc.parsedCredits} Credits Completed</p>
          </div>

          <div className="space-y-1.5 border-t border-border/60 pt-2">
            <span className="text-[10px] font-bold uppercase text-muted-foreground">Extracted Courses</span>
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
              {parsedDoc.extractedCourses.map((course: any, idx: number) => (
                <div key={idx} className="rounded-lg border border-border/60 bg-card p-2 text-xs">
                  <span className="font-bold text-primary block">{course.code}: {course.name}</span>
                  <span className="text-[11px] text-muted-foreground">Grade: {course.grade} ({course.credit} Credits)</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Analysis Output */}
      {analysis ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <span className="text-xs font-semibold text-muted-foreground">Graduation Readiness</span>
              <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">{analysis.graduationReadiness}%</p>
              <p className="text-[11px] text-muted-foreground">Degree progress optimal</p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <span className="text-xs font-semibold text-muted-foreground">Highest Grade Achieved</span>
              <p className="text-2xl font-extrabold text-primary mt-1">{analysis.highestGrade}</p>
              <p className="text-[11px] text-muted-foreground">Across {analysis.totalCourses} courses</p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <span className="text-xs font-semibold text-muted-foreground">Academic Strengths</span>
              <div className="flex flex-wrap gap-1 mt-2">
                {analysis.strengths.map((s: string, i: number) => (
                  <Badge key={i} variant="secondary" className="text-[9px]">
                    {s}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-10 rounded-2xl border border-dashed border-border bg-card text-center">
          <Brain className="size-8 text-primary/60 mb-2" />
          <p className="text-sm font-medium">Click "Run AI Analysis" to evaluate CGPA trends and academic readiness</p>
        </div>
      )}
    </div>
  );
}
