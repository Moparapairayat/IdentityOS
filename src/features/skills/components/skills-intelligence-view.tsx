"use client";

import { useState } from "react";
import {
  Brain,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
  BookOpen,
  Map,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Copy,
  CheckCheck,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  analyzeSkillIntelligenceAction,
  generateSkillGapAnalysisAction,
  generateCareerReadinessReportAction,
  generateSkillRecommendationsAction,
  generateSkillLearningPlanAction,
} from "@/features/skills/actions/skill-actions";

type ActiveTab = "overview" | "gap" | "career" | "recommendations" | "plan";

const TAB_LABELS: { id: ActiveTab; label: string; icon: any; color: string }[] = [
  { id: "overview", label: "Intelligence Overview", icon: Brain, color: "text-indigo-500" },
  { id: "gap", label: "Gap Analysis", icon: Target, color: "text-rose-500" },
  { id: "career", label: "Career Readiness", icon: TrendingUp, color: "text-emerald-500" },
  { id: "recommendations", label: "AI Recommendations", icon: Sparkles, color: "text-amber-500" },
  { id: "plan", label: "30-Day Learning Plan", icon: Map, color: "text-purple-500" },
];

export function SkillsIntelligenceView() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("overview");
  const [isLoading, setIsLoading] = useState(false);
  const [intelligence, setIntelligence] = useState<any | null>(null);
  const [gapData, setGapData] = useState<any | null>(null);
  const [careerData, setCareerData] = useState<any | null>(null);
  const [recsData, setRecsData] = useState<any | null>(null);
  const [planData, setPlanData] = useState<any | null>(null);
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [expandedGap, setExpandedGap] = useState<string | null>(null);

  const hasData = !!intelligence;

  const runFullAudit = async () => {
    setIsLoading(true);
    try {
      const [resIntel, resGap, resCareer, resRecs, resPlan] = await Promise.all([
        analyzeSkillIntelligenceAction(),
        generateSkillGapAnalysisAction(),
        generateCareerReadinessReportAction(),
        generateSkillRecommendationsAction(),
        generateSkillLearningPlanAction(),
      ]);
      setIntelligence(resIntel);
      setGapData(resGap);
      setCareerData(resCareer);
      setRecsData(resRecs);
      setPlanData(resPlan);
    } catch (err) {
      console.error("Skills intelligence audit failed", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(key);
    setTimeout(() => setCopiedText(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-border/60 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
            <Brain className="size-5 text-indigo-500" />
            AI Skills Intelligence Platform
          </h3>
          <p className="text-xs text-muted-foreground">
            Skill Gap Analysis · Career Readiness · AI Recommendations · 30-Day Learning Plan · Market Intelligence
          </p>
        </div>
        <Button onClick={runFullAudit} disabled={isLoading} size="sm" className="gap-1.5 font-semibold text-xs">
          <Sparkles className="size-3.5" />
          {isLoading ? "Running Full Skill Audit..." : "Run AI Skill Audit"}
        </Button>
      </div>

      {!hasData ? (
        <div className="flex flex-col items-center justify-center py-16 rounded-2xl border border-dashed border-border bg-card text-center">
          <Brain className="size-12 text-indigo-500/40 mb-3" />
          <p className="text-sm font-bold text-foreground">AI Skills Intelligence Platform</p>
          <p className="text-xs text-muted-foreground mt-1 max-w-xs">
            Run the AI Skill Audit to unlock: Intelligence Overview, Gap Analysis, Career Readiness Scores, Personalized Recommendations & 30-Day Learning Plan
          </p>
          <Button onClick={runFullAudit} disabled={isLoading} size="sm" className="mt-4 gap-1.5 text-xs">
            <Zap className="size-3.5" />
            {isLoading ? "Analyzing..." : "Start Audit"}
          </Button>
        </div>
      ) : (
        <>
          {/* Tab Bar */}
          <div className="flex flex-wrap gap-1.5">
            {TAB_LABELS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === tab.id
                      ? "bg-primary text-primary-foreground shadow"
                      : "bg-muted/40 text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Icon className={`size-3.5 ${activeTab === tab.id ? "" : tab.color}`} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* ── Intelligence Overview ── */}
          {activeTab === "overview" && intelligence && (
            <div className="space-y-5">
              {/* Overview KPI cards */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                {[
                  { label: "Total Skills", value: intelligence.overview.totalSkills, color: "text-indigo-500" },
                  { label: "Verified", value: intelligence.overview.verifiedSkills, color: "text-emerald-500" },
                  { label: "Avg Confidence", value: `${intelligence.overview.avgConfidence}%`, color: "text-blue-500" },
                  { label: "Verify Rate", value: `${intelligence.overview.verificationRate}%`, color: "text-amber-500" },
                  { label: "Evidence Items", value: intelligence.overview.totalEvidence, color: "text-purple-500" },
                  { label: "Learning Velocity", value: `+${intelligence.overview.learningVelocity}`, color: "text-rose-500" },
                  { label: "Top Category", value: intelligence.overview.topCategory.replace(/_/g, " "), color: "text-primary" },
                ].map((kpi) => (
                  <div key={kpi.label} className="rounded-2xl border border-border bg-card p-3 shadow-sm text-center">
                    <p className={`text-xl font-extrabold ${kpi.color}`}>{kpi.value}</p>
                    <span className="text-[10px] font-semibold text-muted-foreground">{kpi.label}</span>
                  </div>
                ))}
              </div>

              {/* Insight Summary */}
              <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-4">
                <p className="text-xs text-indigo-700 dark:text-indigo-300 font-medium leading-relaxed">{intelligence.insightSummary}</p>
              </div>

              {/* Top Skills */}
              <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
                <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <ShieldCheck className="size-4 text-emerald-500" />
                  Top Skills by Confidence
                </h4>
                <div className="space-y-2">
                  {intelligence.topSkills.map((skill: any, i: number) => (
                    <div key={skill.name} className="flex items-center gap-3">
                      <span className="text-[10px] font-bold text-muted-foreground w-4">{i + 1}</span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="text-xs font-semibold text-foreground">{skill.name}</span>
                          <div className="flex items-center gap-1.5">
                            <Badge variant="outline" className="text-[9px] h-4">{skill.category.replace(/_/g, " ")}</Badge>
                            {skill.verificationStatus === "VERIFIED" && (
                              <CheckCircle2 className="size-3 text-emerald-500" />
                            )}
                            <span className="text-[10px] font-bold text-muted-foreground">{skill.confidence}%</span>
                          </div>
                        </div>
                        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all"
                            style={{ width: `${skill.confidence}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Weak Skills */}
              {intelligence.weakSkills.length > 0 && (
                <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5 space-y-2">
                  <h4 className="text-sm font-bold text-amber-700 dark:text-amber-300 flex items-center gap-2">
                    <AlertTriangle className="size-4" />
                    Skills Needing Attention
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {intelligence.weakSkills.map((s: any) => (
                      <div key={s.name} className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20">
                        <span className="text-xs font-semibold text-amber-700 dark:text-amber-300">{s.name}</span>
                        <Badge variant="outline" className="text-[9px] h-4">{s.confidence}%</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── Gap Analysis ── */}
          {activeTab === "gap" && gapData && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-4 flex items-start gap-3">
                <AlertTriangle className="size-4 text-rose-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-rose-700 dark:text-rose-300">{gapData.gapSummary}</p>
                  <p className="text-[10px] text-rose-600 dark:text-rose-400 mt-0.5">{gapData.totalGapsFound} missing skills identified across industry skill clusters.</p>
                </div>
              </div>

              {gapData.gaps.map((gap: any) => (
                <div key={gap.cluster} className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
                  <button
                    className="w-full flex items-center justify-between p-4 hover:bg-muted/30 transition-colors"
                    onClick={() => setExpandedGap(expandedGap === gap.cluster ? null : gap.cluster)}
                  >
                    <div className="flex items-center gap-3">
                      <Badge
                        className={`text-[9px] font-bold ${
                          gap.priority === "HIGH"
                            ? "bg-rose-600 text-white"
                            : gap.priority === "MEDIUM"
                            ? "bg-amber-500 text-white"
                            : "bg-blue-500/20 text-blue-700 dark:text-blue-300"
                        }`}
                      >
                        {gap.priority}
                      </Badge>
                      <span className="text-sm font-bold text-foreground">{gap.cluster}</span>
                      <span className="text-[10px] text-muted-foreground">{gap.missingSkills.length} missing</span>
                    </div>
                    {expandedGap === gap.cluster ? (
                      <ChevronUp className="size-4 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="size-4 text-muted-foreground" />
                    )}
                  </button>
                  {expandedGap === gap.cluster && (
                    <div className="px-4 pb-4 border-t border-border/60 pt-3">
                      <div className="flex flex-wrap gap-1.5">
                        {gap.missingSkills.map((skill: string) => (
                          <Badge key={skill} variant="outline" className="text-[10px]">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {gapData.outdatedSkills.length > 0 && (
                <div className="rounded-2xl border border-border bg-card p-5 space-y-2 shadow-sm">
                  <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <RefreshCw className="size-4 text-amber-500" />
                    Skills to Refresh
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {gapData.outdatedSkills.map((s: string) => (
                      <Badge key={s} variant="secondary" className="text-[10px]">{s}</Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── Career Readiness ── */}
          {activeTab === "career" && careerData && (
            <div className="space-y-5">
              {/* Score Cards */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
                {[
                  { label: "Overall", value: careerData.scores.overallScore, color: "text-indigo-500" },
                  { label: "Career", value: careerData.scores.careerReadiness, color: "text-blue-500" },
                  { label: "Industry", value: careerData.scores.industryReadiness, color: "text-emerald-500" },
                  { label: "Research", value: careerData.scores.researchReadiness, color: "text-amber-500" },
                  { label: "Scholarship", value: careerData.scores.scholarshipReadiness, color: "text-purple-500" },
                  { label: "Freelancing", value: careerData.scores.freelancingReadiness, color: "text-rose-500" },
                  { label: "Leadership", value: careerData.scores.leadershipReadiness, color: "text-primary" },
                ].map((s) => (
                  <div key={s.label} className="rounded-2xl border border-border bg-card p-4 shadow-sm text-center">
                    <p className={`text-2xl font-extrabold ${s.color}`}>{s.value}%</p>
                    <span className="text-[10px] font-semibold text-muted-foreground">{s.label}</span>
                  </div>
                ))}
              </div>

              {/* Breakdown */}
              <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
                <h4 className="text-sm font-bold text-foreground">Readiness Data Breakdown</h4>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {[
                    { label: "Total Skills", value: careerData.breakdown.totalSkills },
                    { label: "Verified Skills", value: careerData.breakdown.verifiedSkills },
                    { label: "Avg Confidence", value: `${careerData.breakdown.avgConfidence}%` },
                    { label: "Certificates", value: careerData.breakdown.totalCertificates },
                    { label: "Projects", value: careerData.breakdown.totalProjects },
                    { label: "Research Papers", value: careerData.breakdown.totalResearch },
                  ].map((item) => (
                    <div key={item.label} className="p-3 rounded-xl bg-muted/30 border border-border/60">
                      <p className="text-xs font-bold text-foreground">{item.value}</p>
                      <p className="text-[10px] text-muted-foreground">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300">{careerData.readinessSummary}</p>
              </div>
            </div>
          )}

          {/* ── AI Recommendations ── */}
          {activeTab === "recommendations" && recsData && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-3">
                <p className="text-[10px] text-amber-700 dark:text-amber-300 font-medium">
                  Based on: {recsData.basedOn.join(", ")} · Generated at {new Date(recsData.generatedAt).toLocaleTimeString()}
                </p>
              </div>

              {[
                { key: "nextSkills", label: "Next Skills to Learn", icon: Zap, color: "text-indigo-500 border-indigo-500/20 bg-indigo-500/5" },
                { key: "courses", label: "Recommended Courses", icon: BookOpen, color: "text-blue-500 border-blue-500/20 bg-blue-500/5" },
                { key: "certifications", label: "Certifications to Pursue", icon: ShieldCheck, color: "text-emerald-500 border-emerald-500/20 bg-emerald-500/5" },
                { key: "projectIdeas", label: "Project Ideas", icon: Brain, color: "text-purple-500 border-purple-500/20 bg-purple-500/5" },
                { key: "careerPaths", label: "Career Paths", icon: TrendingUp, color: "text-amber-500 border-amber-500/20 bg-amber-500/5" },
              ].map((section) => {
                const Icon = section.icon;
                const items: string[] = recsData.recommendations[section.key] ?? [];
                return (
                  <div key={section.key} className={`rounded-2xl border p-4 space-y-2 ${section.color}`}>
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold flex items-center gap-1.5">
                        <Icon className="size-3.5" />
                        {section.label}
                      </h4>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 text-[10px] px-2 gap-1"
                        onClick={() => handleCopy(section.key, items.join("\n"))}
                      >
                        {copiedText === section.key ? <><CheckCheck className="size-3" /> Copied</> : <><Copy className="size-3" /> Copy</>}
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {items.map((item: string) => (
                        <Badge key={item} variant="secondary" className="text-[10px] font-medium">{item}</Badge>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ── Learning Plan ── */}
          {activeTab === "plan" && planData && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-purple-500/20 bg-purple-500/5 p-4 flex items-start gap-3">
                <Map className="size-4 text-purple-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-purple-700 dark:text-purple-300">{planData.planSummary}</p>
                  <p className="text-[10px] text-purple-600 dark:text-purple-400 mt-0.5">
                    Priority Skills: {planData.prioritySkills.join(", ") || "None identified"} · Strength Areas: {planData.strengthAreas.join(", ") || "None yet"}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {planData.weeklyPlan.map((week: any) => (
                  <div key={week.week} className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-extrabold text-primary">
                        W{week.week}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-foreground">{week.focus}</p>
                        <p className="text-[10px] text-muted-foreground">Goal: {week.goal}</p>
                      </div>
                    </div>
                    <ul className="space-y-1.5 pl-11">
                      {week.tasks.length > 0 ? (
                        week.tasks.map((task: string, i: number) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                            <CheckCircle2 className="size-3.5 text-emerald-500 mt-0.5 shrink-0" />
                            {task}
                          </li>
                        ))
                      ) : (
                        <li className="text-xs text-muted-foreground">Follow the general tasks for this week.</li>
                      )}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
