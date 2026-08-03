"use client";

import { useState } from "react";
import {
  Brain,
  Sparkles,
  Target,
  TrendingUp,
  MessageSquare,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Copy,
  CheckCheck,
  FileText,
  Zap,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  analyzeCareerIntelligenceAction,
  analyzeJobDescriptionMatchAction,
  generateInterviewPrepAction,
  buildCareerTimelineAction,
} from "@/features/career/actions/career-actions";

type ActiveTab = "overview" | "jobmatch" | "interview" | "timeline";

const TAB_CONFIG: { id: ActiveTab; label: string; icon: any; color: string }[] = [
  { id: "overview",   label: "Career Intelligence",  icon: Brain,        color: "text-indigo-500"  },
  { id: "jobmatch",   label: "Job Match Engine",      icon: Target,       color: "text-rose-500"    },
  { id: "interview",  label: "Interview Prep",        icon: MessageSquare,color: "text-amber-500"   },
  { id: "timeline",   label: "Career Timeline",       icon: Clock,        color: "text-purple-500"  },
];

const EVENT_COLORS: Record<string, string> = {
  ACADEMIC:    "border-blue-500  bg-blue-500/10  text-blue-500",
  GRADUATION:  "border-emerald-500 bg-emerald-500/10 text-emerald-500",
  EXPERIENCE:  "border-indigo-500 bg-indigo-500/10 text-indigo-500",
  CERTIFICATE: "border-amber-500 bg-amber-500/10 text-amber-500",
  RESEARCH:    "border-purple-500 bg-purple-500/10 text-purple-500",
  PROJECT:     "border-rose-500  bg-rose-500/10  text-rose-500",
};

export function CareerIntelligenceView() {
  const [activeTab, setActiveTab]     = useState<ActiveTab>("overview");
  const [isLoading, setIsLoading]     = useState(false);
  const [overviewData, setOverview]   = useState<any | null>(null);
  const [jobMatchData, setJobMatch]   = useState<any | null>(null);
  const [interviewData, setInterview] = useState<any | null>(null);
  const [timelineData, setTimeline]   = useState<any | null>(null);
  const [jdText, setJdText]           = useState("");
  const [targetRole, setTargetRole]   = useState("");
  const [copiedKey, setCopiedKey]     = useState<string | null>(null);
  const [expandedYear, setExpandedYear] = useState<string | null>(null);

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const runOverview = async () => {
    setIsLoading(true);
    try {
      const [res, tl] = await Promise.all([
        analyzeCareerIntelligenceAction(),
        buildCareerTimelineAction(),
      ]);
      setOverview(res);
      setTimeline(tl);
    } finally {
      setIsLoading(false);
    }
  };

  const runJobMatch = async () => {
    if (!jdText.trim()) return;
    setIsLoading(true);
    try {
      const res = await analyzeJobDescriptionMatchAction(jdText);
      setJobMatch(res);
    } finally {
      setIsLoading(false);
    }
  };

  const runInterviewPrep = async () => {
    setIsLoading(true);
    try {
      const res = await generateInterviewPrepAction(targetRole || undefined);
      setInterview(res);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-border/60 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
            <Brain className="size-5 text-indigo-500" />
            AI Career Intelligence Platform
          </h3>
          <p className="text-xs text-muted-foreground">
            Career Readiness Scores · Job Match Engine · AI Interview Prep · Career Timeline
          </p>
        </div>
        <Button onClick={runOverview} disabled={isLoading} size="sm" className="gap-1.5 font-semibold text-xs">
          <Sparkles className="size-3.5" />
          {isLoading ? "Analyzing..." : "Run Career Audit"}
        </Button>
      </div>

      {/* Tab Bar */}
      <div className="flex flex-wrap gap-1.5">
        {TAB_CONFIG.map((tab) => {
          const Icon = tab.icon;
          return (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground shadow"
                  : "bg-muted/40 text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}>
              <Icon className={`size-3.5 ${activeTab === tab.id ? "" : tab.color}`} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ── Career Intelligence Overview ── */}
      {activeTab === "overview" && (
        <>
          {!overviewData ? (
            <div className="flex flex-col items-center justify-center py-14 rounded-2xl border border-dashed border-border bg-card text-center">
              <Brain className="size-12 text-indigo-500/40 mb-3" />
              <p className="text-sm font-bold text-foreground">AI Career Intelligence</p>
              <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                Click "Run Career Audit" above to compute your 8 career scores across readiness, ATS, technical, leadership, research and more.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Score Cards */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
                {[
                  { label: "Overall",        value: overviewData.scores.overallScore,         color: "text-indigo-500"  },
                  { label: "Career Ready",   value: overviewData.scores.careerReadiness,       color: "text-blue-500"   },
                  { label: "ATS Score",      value: overviewData.scores.atsCompatibility,      color: "text-emerald-500"},
                  { label: "Professional",   value: overviewData.scores.professionalStrength,  color: "text-amber-500"  },
                  { label: "Technical",      value: overviewData.scores.technicalScore,         color: "text-rose-500"   },
                  { label: "Research",       value: overviewData.scores.researchScore,          color: "text-purple-500" },
                  { label: "Leadership",     value: overviewData.scores.leadershipScore,        color: "text-cyan-500"   },
                  { label: "Portfolio",      value: overviewData.scores.portfolioScore,         color: "text-primary"    },
                ].map((s) => (
                  <div key={s.label} className="rounded-2xl border border-border bg-card p-3 shadow-sm text-center">
                    <p className={`text-xl font-extrabold ${s.color}`}>{s.value}%</p>
                    <span className="text-[10px] font-semibold text-muted-foreground">{s.label}</span>
                  </div>
                ))}
              </div>

              {/* Insight Banner */}
              <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-4 flex gap-3 items-start">
                <Sparkles className="size-4 text-indigo-500 mt-0.5 shrink-0" />
                <p className="text-xs font-medium text-indigo-700 dark:text-indigo-300">{overviewData.intelligenceSummary}</p>
              </div>

              {/* Data Breakdown */}
              <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
                <h4 className="text-sm font-bold text-foreground">Profile Data Breakdown</h4>
                <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
                  {[
                    { label: "Resumes",      value: overviewData.breakdown.totalResumes      },
                    { label: "Experience",   value: overviewData.breakdown.totalExperiences  },
                    { label: "Certificates", value: overviewData.breakdown.totalCertificates },
                    { label: "Projects",     value: overviewData.breakdown.totalProjects     },
                    { label: "Skills",       value: overviewData.breakdown.totalSkills       },
                    { label: "Verified",     value: overviewData.breakdown.verifiedSkills    },
                    { label: "Research",     value: overviewData.breakdown.totalResearch     },
                    { label: "Avg ATS",      value: `${overviewData.breakdown.avgAtsScore}%` },
                    { label: "Avg Skill",    value: `${overviewData.breakdown.avgSkillConfidence}%` },
                  ].map((item) => (
                    <div key={item.label} className="p-2 rounded-xl bg-muted/30 border border-border/60 text-center">
                      <p className="text-sm font-bold text-foreground">{item.value}</p>
                      <p className="text-[10px] text-muted-foreground">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Experience Type Breakdown */}
              {Object.keys(overviewData.expTypeBreakdown).length > 0 && (
                <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-2">
                  <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <TrendingUp className="size-4 text-emerald-500" />
                    Experience Type Breakdown
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(overviewData.expTypeBreakdown).map(([type, count]: [string, any]) => (
                      <div key={type} className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-muted/30 border border-border/60">
                        <span className="text-xs font-semibold text-foreground capitalize">{type.toLowerCase()}</span>
                        <Badge variant="secondary" className="text-[9px]">{count}</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* ── Job Match Engine ── */}
      {activeTab === "jobmatch" && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
            <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
              <Target className="size-4 text-rose-500" />
              Paste Job Description
            </h4>
            <textarea
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              placeholder="Paste the full job description here..."
              rows={7}
              className="w-full rounded-xl border border-border bg-muted/20 p-3 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none font-mono"
            />
            <Button onClick={runJobMatch} disabled={isLoading || !jdText.trim()} size="sm" className="gap-1.5 text-xs font-semibold">
              <Zap className="size-3.5" />
              {isLoading ? "Analyzing..." : "Analyze Match"}
            </Button>
          </div>

          {jobMatchData && (
            <div className="space-y-4">
              {/* Match Score */}
              <div className={`rounded-2xl border p-5 shadow-sm ${jobMatchData.matchScore >= 70 ? "border-emerald-500/30 bg-emerald-500/5" : jobMatchData.matchScore >= 40 ? "border-amber-500/30 bg-amber-500/5" : "border-rose-500/30 bg-rose-500/5"}`}>
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className={`text-4xl font-extrabold ${jobMatchData.matchScore >= 70 ? "text-emerald-500" : jobMatchData.matchScore >= 40 ? "text-amber-500" : "text-rose-500"}`}>
                      {jobMatchData.matchScore}%
                    </p>
                    <span className="text-[10px] font-bold text-muted-foreground">Match Score</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-foreground">{jobMatchData.resumeRecommendation}</p>
                    <div className="mt-2 h-2 rounded-full bg-muted overflow-hidden">
                      <div className={`h-full rounded-full transition-all ${jobMatchData.matchScore >= 70 ? "bg-emerald-500" : jobMatchData.matchScore >= 40 ? "bg-amber-500" : "bg-rose-500"}`} style={{ width: `${jobMatchData.matchScore}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Matching Skills */}
              {jobMatchData.matchingSkills.length > 0 && (
                <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 space-y-2">
                  <h5 className="text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5"><CheckCircle2 className="size-3.5" /> Matching Skills ({jobMatchData.matchingSkills.length})</h5>
                  <div className="flex flex-wrap gap-1.5">
                    {jobMatchData.matchingSkills.map((s: any) => (
                      <div key={s.name} className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                        <span className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">{s.name}</span>
                        {s.verified && <CheckCircle2 className="size-2.5 text-emerald-500" />}
                        <span className="text-[9px] text-muted-foreground">{s.confidence}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Missing Keywords */}
              {jobMatchData.missingKeywords.length > 0 && (
                <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4 space-y-2">
                  <h5 className="text-xs font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1.5"><AlertTriangle className="size-3.5" /> Missing Keywords ({jobMatchData.missingKeywords.length})</h5>
                  <div className="flex flex-wrap gap-1.5">
                    {jobMatchData.missingKeywords.map((kw: string) => (
                      <Badge key={kw} variant="outline" className="text-[10px]">{kw}</Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Matching Evidence */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { label: "Matching Certificates", items: jobMatchData.matchingCertificates, color: "border-amber-500/20 bg-amber-500/5 text-amber-700 dark:text-amber-300" },
                  { label: "Matching Projects",     items: jobMatchData.matchingProjects,     color: "border-purple-500/20 bg-purple-500/5 text-purple-700 dark:text-purple-300" },
                  { label: "Matching Experience",   items: jobMatchData.matchingExperience,   color: "border-blue-500/20 bg-blue-500/5 text-blue-700 dark:text-blue-300" },
                ].map((section) => (
                  <div key={section.label} className={`rounded-2xl border p-4 space-y-2 ${section.color}`}>
                    <h5 className="text-xs font-bold">{section.label}</h5>
                    <ul className="space-y-1">
                      {section.items.length > 0 ? section.items.map((item: string) => (
                        <li key={item} className="text-[10px] flex items-center gap-1.5"><CheckCircle2 className="size-3 shrink-0" />{item}</li>
                      )) : <li className="text-[10px] opacity-60">None matched</li>}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── Interview Prep ── */}
      {activeTab === "interview" && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm flex flex-col sm:flex-row gap-3 items-end">
            <div className="flex-1">
              <label className="text-[10px] font-bold text-muted-foreground uppercase block mb-1">Target Role (optional)</label>
              <input
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="e.g. Senior AI Engineer, Staff Software Engineer..."
                className="w-full rounded-xl border border-border bg-muted/20 px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>
            <Button onClick={runInterviewPrep} disabled={isLoading} size="sm" className="gap-1.5 text-xs font-semibold shrink-0">
              <MessageSquare className="size-3.5" />
              {isLoading ? "Generating..." : "Generate Interview Prep"}
            </Button>
          </div>

          {interviewData && (
            <div className="space-y-4">
              {/* Context Banner */}
              <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-3 flex flex-wrap gap-3">
                <div>
                  <span className="text-[10px] font-bold text-muted-foreground">Target Role</span>
                  <p className="text-xs font-bold text-foreground">{interviewData.targetRole}</p>
                </div>
                {interviewData.latestRoleContext && (
                  <div>
                    <span className="text-[10px] font-bold text-muted-foreground">Latest Experience</span>
                    <p className="text-xs font-bold text-foreground">{interviewData.latestRoleContext}</p>
                  </div>
                )}
                <div>
                  <span className="text-[10px] font-bold text-muted-foreground">Top Skills Used</span>
                  <p className="text-xs font-bold text-foreground">{interviewData.topSkillsIdentified.join(", ")}</p>
                </div>
              </div>

              {/* Question Sections */}
              {[
                { label: "Technical Questions",  key: "technicalQuestions",  color: "border-blue-500/20 bg-blue-500/5 text-blue-700 dark:text-blue-300",   icon: Zap },
                { label: "HR Questions",         key: "hrQuestions",         color: "border-emerald-500/20 bg-emerald-500/5 text-emerald-700 dark:text-emerald-300", icon: FileText },
                { label: "Behavioral Questions", key: "behavioralQuestions", color: "border-amber-500/20 bg-amber-500/5 text-amber-700 dark:text-amber-300", icon: MessageSquare },
                { label: "Project Questions",    key: "projectQuestions",    color: "border-purple-500/20 bg-purple-500/5 text-purple-700 dark:text-purple-300", icon: Brain },
                { label: "Research Questions",   key: "researchQuestions",   color: "border-rose-500/20 bg-rose-500/5 text-rose-700 dark:text-rose-300",   icon: TrendingUp },
              ].map((section) => {
                const Icon = section.icon;
                const qs: string[] = interviewData[section.key] ?? [];
                if (qs.length === 0) return null;
                return (
                  <div key={section.key} className={`rounded-2xl border p-4 space-y-3 ${section.color}`}>
                    <div className="flex items-center justify-between">
                      <h5 className="text-xs font-bold flex items-center gap-1.5"><Icon className="size-3.5" />{section.label}</h5>
                      <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2 gap-1" onClick={() => handleCopy(section.key, qs.join("\n"))}>
                        {copiedKey === section.key ? <><CheckCheck className="size-3" /> Copied</> : <><Copy className="size-3" /> Copy All</>}
                      </Button>
                    </div>
                    <ul className="space-y-2">
                      {qs.map((q, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs">
                          <span className="font-bold shrink-0 w-4">{i + 1}.</span>
                          {q}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}

              {/* Prep Tips */}
              <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-2">
                <h5 className="text-xs font-bold text-foreground flex items-center gap-2"><CheckCircle2 className="size-3.5 text-emerald-500" /> Interview Success Tips</h5>
                <ul className="space-y-1.5">
                  {interviewData.prepTips.map((tip: string, i: number) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <span className="text-emerald-500 font-bold shrink-0">→</span>{tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          {!interviewData && !isLoading && (
            <div className="flex flex-col items-center justify-center py-12 rounded-2xl border border-dashed border-border bg-card text-center">
              <MessageSquare className="size-10 text-amber-500/40 mb-3" />
              <p className="text-sm font-bold">AI Interview Preparation</p>
              <p className="text-xs text-muted-foreground mt-1 max-w-xs">Generate personalized Technical, HR, Behavioral, Project & Research interview questions tailored to your profile.</p>
            </div>
          )}
        </div>
      )}

      {/* ── Career Timeline ── */}
      {activeTab === "timeline" && (
        <>
          {!timelineData ? (
            <div className="flex flex-col items-center justify-center py-12 rounded-2xl border border-dashed border-border bg-card text-center">
              <Clock className="size-10 text-purple-500/40 mb-3" />
              <p className="text-sm font-bold">Career Timeline</p>
              <p className="text-xs text-muted-foreground mt-1 max-w-xs">Click "Run Career Audit" to build your unified career timeline across Academic, Experience, Certificates, Research and Projects.</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-2xl border border-purple-500/20 bg-purple-500/5 p-4 flex items-start gap-3">
                <Clock className="size-4 text-purple-500 mt-0.5 shrink-0" />
                <p className="text-xs font-medium text-purple-700 dark:text-purple-300">{timelineData.timelineSummary}</p>
              </div>

              {timelineData.totalEvents === 0 ? (
                <p className="text-xs text-muted-foreground text-center py-8">No timeline events found. Add academic records, experience, certificates, research and projects to build your timeline.</p>
              ) : (
                <div className="space-y-2">
                  {Object.entries(timelineData.yearGroups)
                    .sort(([a], [b]) => Number(b) - Number(a))
                    .map(([year, events]: [string, any]) => (
                      <div key={year} className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
                        <button
                          className="w-full flex items-center justify-between px-5 py-3 hover:bg-muted/30 transition-colors"
                          onClick={() => setExpandedYear(expandedYear === year ? null : year)}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-extrabold text-foreground">{year}</span>
                            <Badge variant="secondary" className="text-[9px]">{events.length} event{events.length > 1 ? "s" : ""}</Badge>
                          </div>
                          {expandedYear === year ? <ChevronUp className="size-4 text-muted-foreground" /> : <ChevronDown className="size-4 text-muted-foreground" />}
                        </button>
                        {expandedYear === year && (
                          <div className="border-t border-border/60 px-5 py-3 space-y-2">
                            {events.map((ev: any, i: number) => {
                              const colorClass = EVENT_COLORS[ev.type] ?? "border-muted bg-muted/20 text-muted-foreground";
                              return (
                                <div key={i} className={`flex items-start gap-3 p-3 rounded-xl border ${colorClass}`}>
                                  <div className="flex-1">
                                    <p className="text-xs font-bold">{ev.title}</p>
                                    <p className="text-[10px] opacity-80">{ev.subtitle} · {ev.type.replace(/_/g, " ")}</p>
                                  </div>
                                  <Badge variant="outline" className="text-[9px] shrink-0">{new Date(ev.date).toLocaleDateString("en-US", { month: "short", year: "numeric" })}</Badge>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
