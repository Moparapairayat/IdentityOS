"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  BookOpen,
  TrendingUp,
  CheckCircle2,
  XCircle,
  Award,
  Hash,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Course {
  id?: string;
  courseCode: string;
  courseName: string;
  credit: number;
  grade: string;
  gradePoint?: number | null;
  instructor?: string | null;
  remarks?: string | null;
}

interface Semester {
  id?: string;
  semesterNumber: number;
  semesterName: string;
  academicYear: string;
  credits?: number | null;
  cgpa?: number | null;
  resultStatus?: string | null;
  remarks?: string | null;
  courses?: Course[];
}

interface TranscriptCourseTableProps {
  semesters: Semester[];
  scale?: number;
  /** show ECTS column (EU credit conversion). ECTS = credit × 0.5 by default */
  showEcts?: boolean;
  /** Education level — used to decide grade legend system */
  educationLevel?: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Compute ECTS from credit hours (EU: 1 credit ≈ 0.5 ECTS) */
function toEcts(credit: number): number {
  return Math.round(credit * 0.5 * 10) / 10;
}

/** Infer education level from program text */
function getGradeColorClass(grade: string): string {
  const g = grade.toUpperCase().trim();

  // OTHM / UK grading (D, M, P)
  if (g === "D" || g === "DISTINCTION") return "text-emerald-600 dark:text-emerald-400 font-extrabold";
  if (g === "M" || g === "MERIT") return "text-sky-600 dark:text-sky-400 font-bold";
  if (g === "P" || g === "PASS") return "text-slate-700 dark:text-slate-300 font-semibold";

  // GPA-style
  if (g === "A+" || g === "A") return "text-emerald-600 dark:text-emerald-400 font-extrabold";
  if (g === "A-" || g === "B+" || g === "B") return "text-sky-600 dark:text-sky-400 font-bold";
  if (g === "B-" || g === "C+" || g === "C") return "text-amber-600 dark:text-amber-400 font-semibold";
  if (g === "C-" || g === "D+" || g === "D") return "text-orange-500 dark:text-orange-400 font-semibold";
  if (g === "F" || g === "FAIL" || g === "FAILED" || g === "W") return "text-rose-600 dark:text-rose-400 font-bold";

  // Numeric
  const num = parseFloat(g);
  if (!isNaN(num)) {
    if (num >= 80) return "text-emerald-600 dark:text-emerald-400 font-bold";
    if (num >= 65) return "text-sky-600 dark:text-sky-400 font-bold";
    if (num >= 50) return "text-amber-600 dark:text-amber-400 font-semibold";
    return "text-rose-600 dark:text-rose-400 font-bold";
  }

  return "text-slate-700 dark:text-slate-300 font-semibold";
}

function isFailGrade(grade: string): boolean {
  const g = grade.toUpperCase().trim();
  return g === "F" || g === "FAIL" || g === "FAILED" || g === "W" || parseFloat(g) < 40;
}

function isHighGrade(grade: string): boolean {
  const g = grade.toUpperCase().trim();
  return g === "D" || g === "DISTINCTION" || g === "A+" || g === "A" || parseFloat(g) >= 80;
}

// ─── Sub-component: Single Semester Table ─────────────────────────────────────

function SemesterTable({
  semester,
  showEcts,
  defaultOpen = false,
}: {
  semester: Semester;
  showEcts: boolean;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const courses = semester.courses ?? [];

  const totalCredits = courses.reduce((s, c) => s + (c.credit || 0), 0);
  const totalEcts = toEcts(totalCredits);
  const passedCount = courses.filter((c) => !isFailGrade(c.grade)).length;
  const failCount = courses.length - passedCount;
  const distinctions = courses.filter((c) => isHighGrade(c.grade)).length;

  return (
    <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800/70 overflow-hidden shadow-sm">
      {/* Semester Header — click to expand */}
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="w-full flex items-center justify-between gap-3 px-4 py-3 bg-slate-50 dark:bg-slate-900/60 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors text-left"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center justify-center size-7 rounded-lg bg-primary/10 text-primary shrink-0">
            <Hash className="size-3.5" />
          </div>
          <div className="min-w-0">
            <span className="text-xs font-extrabold text-foreground block truncate">
              {semester.semesterName}
              {semester.academicYear ? (
                <span className="ml-1.5 text-muted-foreground font-normal">
                  · {semester.academicYear}
                </span>
              ) : null}
            </span>
            <span className="text-[10px] text-muted-foreground">
              {courses.length} unit{courses.length !== 1 ? "s" : ""} ·{" "}
              {totalCredits} credits
              {showEcts ? ` · ${totalEcts} ECTS` : ""}
              {semester.cgpa ? ` · GPA ${semester.cgpa}` : ""}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Mini pass/fail pills */}
          {passedCount > 0 && (
            <span className="hidden sm:flex items-center gap-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
              <CheckCircle2 className="size-3" /> {passedCount}
            </span>
          )}
          {failCount > 0 && (
            <span className="hidden sm:flex items-center gap-1 text-[10px] font-bold text-rose-600 dark:text-rose-400 bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 rounded-full">
              <XCircle className="size-3" /> {failCount}
            </span>
          )}
          {distinctions > 0 && (
            <span className="hidden sm:flex items-center gap-1 text-[10px] font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
              <Award className="size-3" /> {distinctions}
            </span>
          )}
          {open ? (
            <ChevronUp className="size-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="size-4 text-muted-foreground" />
          )}
        </div>
      </button>

      {/* Collapsible Course Table */}
      {open && (
        <div className="overflow-x-auto">
          {courses.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center bg-card">
              <BookOpen className="size-5 text-muted-foreground/40 mb-1.5" />
              <p className="text-xs text-muted-foreground">No courses added for this semester.</p>
            </div>
          ) : (
            <table className="w-full text-xs">
              <thead>
                <tr className="border-t border-slate-200/70 dark:border-slate-800/60 bg-slate-50/80 dark:bg-slate-900/40">
                  <th className="text-left px-4 py-2.5 font-extrabold uppercase tracking-wide text-[10px] text-muted-foreground whitespace-nowrap">
                    Unit Ref
                  </th>
                  <th className="text-left px-3 py-2.5 font-extrabold uppercase tracking-wide text-[10px] text-muted-foreground">
                    Title
                  </th>
                  <th className="text-center px-3 py-2.5 font-extrabold uppercase tracking-wide text-[10px] text-muted-foreground whitespace-nowrap">
                    Credit
                  </th>
                  {showEcts && (
                    <th className="text-center px-3 py-2.5 font-extrabold uppercase tracking-wide text-[10px] text-muted-foreground whitespace-nowrap">
                      ECTS
                    </th>
                  )}
                  <th className="text-center px-3 py-2.5 font-extrabold uppercase tracking-wide text-[10px] text-muted-foreground">
                    Grade
                  </th>
                  <th className="text-left px-3 py-2.5 font-extrabold uppercase tracking-wide text-[10px] text-muted-foreground hidden md:table-cell">
                    Remarks
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50 bg-white dark:bg-slate-900/20">
                {courses.map((course, idx) => {
                  const failed = isFailGrade(course.grade);
                  return (
                    <tr
                      key={course.id || idx}
                      className={`transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/30 ${
                        failed ? "bg-rose-50/40 dark:bg-rose-950/10" : ""
                      }`}
                    >
                      {/* Unit Ref */}
                      <td className="px-4 py-2.5 whitespace-nowrap">
                        <span className="font-mono text-[11px] font-bold text-primary bg-primary/8 px-2 py-0.5 rounded-md border border-primary/15">
                          {course.courseCode}
                        </span>
                      </td>

                      {/* Title */}
                      <td className="px-3 py-2.5">
                        <span className="font-medium text-foreground leading-snug line-clamp-2">
                          {course.courseName}
                        </span>
                        {course.instructor && (
                          <span className="block text-[10px] text-muted-foreground mt-0.5">
                            {course.instructor}
                          </span>
                        )}
                      </td>

                      {/* Credit */}
                      <td className="px-3 py-2.5 text-center">
                        <span className="font-bold text-foreground">{course.credit}</span>
                      </td>

                      {/* ECTS */}
                      {showEcts && (
                        <td className="px-3 py-2.5 text-center">
                          <span className="font-semibold text-muted-foreground">
                            {toEcts(course.credit)}
                          </span>
                        </td>
                      )}

                      {/* Grade */}
                      <td className="px-3 py-2.5 text-center">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-lg text-[11px] border ${
                            failed
                              ? "bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-400 font-bold"
                              : isHighGrade(course.grade)
                              ? "bg-emerald-500/10 border-emerald-500/20"
                              : "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700"
                          } ${getGradeColorClass(course.grade)}`}
                        >
                          {course.grade}
                        </span>
                      </td>

                      {/* Remarks */}
                      <td className="px-3 py-2.5 hidden md:table-cell">
                        <span className="text-[10px] text-muted-foreground">
                          {course.remarks || "—"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>

              {/* Footer totals row */}
              <tfoot>
                <tr className="border-t-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60">
                  <td className="px-4 py-2.5 text-[10px] font-extrabold uppercase text-muted-foreground" colSpan={2}>
                    Semester Total
                  </td>
                  <td className="px-3 py-2.5 text-center font-extrabold text-foreground">
                    {totalCredits}
                  </td>
                  {showEcts && (
                    <td className="px-3 py-2.5 text-center font-extrabold text-foreground">
                      {totalEcts}
                    </td>
                  )}
                  <td className="px-3 py-2.5 text-center">
                    {semester.cgpa ? (
                      <span className="font-extrabold text-primary text-[11px]">
                        GPA {semester.cgpa}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                  <td className="px-3 py-2.5 hidden md:table-cell">
                    <span
                      className={`text-[10px] font-bold ${
                        semester.resultStatus?.toUpperCase() === "PASS"
                          ? "text-emerald-600"
                          : semester.resultStatus
                          ? "text-rose-600"
                          : "text-muted-foreground"
                      }`}
                    >
                      {semester.resultStatus || "—"}
                    </span>
                  </td>
                </tr>
              </tfoot>
            </table>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────────

export function TranscriptCourseTable({
  semesters,
  scale = 4.0,
  showEcts = true,
  educationLevel,
}: TranscriptCourseTableProps) {
  // Overall stats across all semesters
  const allCourses = semesters.flatMap((s) => s.courses ?? []);
  const totalCredits = allCourses.reduce((s, c) => s + (c.credit || 0), 0);
  const passedCount = allCourses.filter((c) => !isFailGrade(c.grade)).length;
  const failCount = allCourses.length - passedCount;
  const distinctions = allCourses.filter((c) => isHighGrade(c.grade)).length;
  const passRate = allCourses.length > 0 ? Math.round((passedCount / allCourses.length) * 100) : 0;

  if (semesters.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-8 text-center bg-card/60">
        <BookOpen className="size-7 text-muted-foreground/40 mb-2" />
        <p className="text-sm font-medium text-muted-foreground">No semester data available</p>
        <p className="text-xs text-muted-foreground/70 mt-0.5">
          Add semesters and courses to your academic record to see the course breakdown here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* ── Summary Stats Bar ─────────────────────────── */}
      {allCourses.length > 0 && (
        <div className="rounded-2xl border border-border/80 bg-card p-4 shadow-sm space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="flex flex-col items-center gap-0.5 p-2 rounded-xl bg-primary/5 border border-primary/10">
              <span className="text-lg font-extrabold text-foreground">{allCourses.length}</span>
              <span className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                Total Units
              </span>
            </div>
            <div className="flex flex-col items-center gap-0.5 p-2 rounded-xl bg-emerald-500/8 border border-emerald-500/15">
              <span className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400">
                {passedCount}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                Passed
              </span>
            </div>
            <div className="flex flex-col items-center gap-0.5 p-2 rounded-xl bg-amber-500/8 border border-amber-500/15">
              <span className="text-lg font-extrabold text-amber-600 dark:text-amber-400">
                {distinctions}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                Distinctions
              </span>
            </div>
            <div
              className={`flex flex-col items-center gap-0.5 p-2 rounded-xl border ${
                failCount > 0
                  ? "bg-rose-500/8 border-rose-500/15"
                  : "bg-slate-100/60 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700"
              }`}
            >
              <span
                className={`text-lg font-extrabold ${
                  failCount > 0 ? "text-rose-600 dark:text-rose-400" : "text-muted-foreground"
                }`}
              >
                {failCount}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                Failed
              </span>
            </div>
          </div>

          {/* Pass Rate Progress Bar */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[10px]">
              <span className="font-bold text-muted-foreground uppercase tracking-wide">
                Pass Rate
              </span>
              <span className="font-extrabold text-foreground">{passRate}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-700 ${
                  passRate >= 90
                    ? "bg-gradient-to-r from-emerald-500 to-emerald-400"
                    : passRate >= 70
                    ? "bg-gradient-to-r from-sky-500 to-sky-400"
                    : passRate >= 50
                    ? "bg-gradient-to-r from-amber-500 to-amber-400"
                    : "bg-gradient-to-r from-rose-500 to-rose-400"
                }`}
                style={{ width: `${passRate}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] text-muted-foreground border-t border-border/50 pt-2">
            <span>
              <span className="font-bold text-foreground">{totalCredits}</span> Total Credits
              {showEcts ? (
                <>
                  {" · "}
                  <span className="font-bold text-foreground">{toEcts(totalCredits)}</span> ECTS
                </>
              ) : null}
            </span>
            <span>
              <span className="font-bold text-foreground">{semesters.length}</span> Semester
              {semesters.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
      )}

      {/* ── Semester Tables ───────────────────────────── */}
      <div className="space-y-2">
        {semesters.map((semester, idx) => (
          <SemesterTable
            key={semester.id || idx}
            semester={semester}
            showEcts={showEcts}
            defaultOpen={idx === 0}
          />
        ))}
      </div>
    </div>
  );
}
