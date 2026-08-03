"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Cell,
} from "recharts";
import { GraduationCap, BarChart3, Trophy, BookOpen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface AnalyticsData {
  levelChartData: { name: string; count: number }[];
  cgpaHistory: { level: string; program: string; cgpa: number; year: number }[];
  creditsChartData: { name: string; credits: number }[];
  totalRecords: number;
}

interface AcademicAnalyticsViewProps {
  data: AnalyticsData;
}

const BAR_COLORS = [
  "#3b82f6",
  "#10b981",
  "#8b5cf6",
  "#f59e0b",
  "#ec4899",
  "#06b6d4",
  "#6366f1",
  "#84cc16",
];

export function AcademicAnalyticsView({ data }: AcademicAnalyticsViewProps) {
  if (data.totalRecords === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
          <BarChart3 className="size-7" />
        </div>
        <h3 className="text-lg font-semibold">No Academic Analytics Available</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          Add your academic qualifications to see graphical insights, CGPA trends, and credit distributions.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Education Levels Distribution */}
      <Card className="rounded-2xl border border-border/80 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <GraduationCap className="size-5 text-primary" />
            Qualifications by Education Level
          </CardTitle>
        </CardHeader>
        <CardContent className="h-64 pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.levelChartData} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11 }}
                interval={0}
                angle={-20}
                textAnchor="end"
              />
              <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(15, 23, 42, 0.9)",
                  border: "none",
                  borderRadius: "8px",
                  color: "#fff",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="count" radius={[6, 6, 0, 0]} name="Records">
                {data.levelChartData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={BAR_COLORS[index % BAR_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* CGPA Progression */}
      <Card className="rounded-2xl border border-border/80 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Trophy className="size-5 text-amber-500" />
            CGPA Academic Progression
          </CardTitle>
        </CardHeader>
        <CardContent className="h-64 pt-2">
          {data.cgpaHistory.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.cgpaHistory} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="program" tick={{ fontSize: 11 }} interval={0} angle={-20} textAnchor="end" />
                <YAxis domain={[0, 4.0]} tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(15, 23, 42, 0.9)",
                    border: "none",
                    borderRadius: "8px",
                    color: "#fff",
                    fontSize: "12px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="cgpa"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ r: 5, fill: "#3b82f6" }}
                  activeDot={{ r: 7 }}
                  name="CGPA"
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              No CGPA data available yet
            </div>
          )}
        </CardContent>
      </Card>

      {/* Credits Distribution */}
      <Card className="rounded-2xl border border-border/80 shadow-sm lg:col-span-2">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <BookOpen className="size-5 text-emerald-500" />
            Completed Credits by Qualification Level
          </CardTitle>
        </CardHeader>
        <CardContent className="h-60 pt-2">
          {data.creditsChartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.creditsChartData} margin={{ top: 10, right: 10, left: -10, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(15, 23, 42, 0.9)",
                    border: "none",
                    borderRadius: "8px",
                    color: "#fff",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="credits" fill="#10b981" radius={[6, 6, 0, 0]} name="Credits" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              No credit breakdown available
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
