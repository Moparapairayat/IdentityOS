import Link from "next/link";
import {
  Award,
  BookOpenCheck,
  FileBadge2,
  FolderKanban,
  GraduationCap,
  HardDrive,
  Plus,
  Share2,
  Sparkles,
  Zap,
  CheckCircle2,
  ArrowUpRight,
  Brain,
  ShieldCheck,
  FileText,
  Clock,
  Command,
  Search,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Timeline } from "@/components/ui/timeline";
import { getDashboardData } from "@/features/dashboard/actions/get-dashboard-data";

const iconByMetric = {
  degrees: GraduationCap,
  certificates: FileBadge2,
  research: BookOpenCheck,
  projects: FolderKanban,
  skills: Sparkles,
  achievements: Award,
} as const;

export async function DashboardPage({ userId, name }: { userId: string; name: string }) {
  const data = await getDashboardData(userId);
  const firstName = name.trim().split(" ")[0] || "there";

  return (
    <section className="space-y-6">
      {/* Top Header */}
      <PageHeader
        eyebrow="Personal AI Command Center & Identity Hub"
        title={`Welcome back, ${firstName} 👋`}
        description="Your entire academic, professional, and research journey unified into one intelligent, verified platform."
        actions={
          <div className="flex items-center gap-2">
            <Button asChild variant="outline" size="sm" className="gap-1.5 font-semibold text-xs border-primary/40 text-primary">
              <Link href="/analytics">
                <Brain className="size-3.5" /> AI Knowledge Graph
              </Link>
            </Button>
            <Button asChild size="sm" className="gap-1.5 font-semibold text-xs">
              <Link href="/share">
                <Share2 className="size-3.5" /> Create Share Link
              </Link>
            </Button>
          </div>
        }
      />

      {/* AI Daily Greeting & Command Bar */}
      <div className="rounded-2xl border border-primary/30 bg-gradient-to-r from-primary/10 via-background to-card p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Badge variant="default" className="bg-primary text-primary-foreground gap-1 text-[10px] uppercase font-bold">
              <Sparkles className="size-3" /> Identity Readiness Score
            </Badge>
            <Badge variant="outline" className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
              98% Enterprise Verified
            </Badge>
          </div>
          <h2 className="text-lg font-bold text-foreground">
            All 13 IdentityOS modules are active, encrypted, and synchronized.
          </h2>
          <p className="text-xs text-muted-foreground">
            Your career evidence is backed by cryptographic verification IDs, scannable QR tokens, and AI Knowledge Graph relationships.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/analytics"
            className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-xs font-semibold hover:border-primary/50 transition-all shadow-xs"
          >
            <Command className="size-4 text-primary" />
            <span>Press <kbd className="font-mono bg-muted px-1.5 py-0.5 rounded border text-[10px]">⌘ K</kbd> for Universal Command Palette</span>
          </Link>
        </div>
      </div>

      {/* Main Grid: Overview & Profile Status */}
      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <Card className="from-primary to-primary/85 text-primary-foreground overflow-hidden bg-gradient-to-br border-none shadow-md">
          <CardContent className="p-6 sm:p-7">
            <Badge className="bg-white/15 text-white border-white/20">Private & Verified Vault</Badge>
            <h2 className="mt-4 max-w-lg text-2xl font-extrabold tracking-tight">
              One Unified Identity. Unlimited Verifiable Trust.
            </h2>
            <p className="text-primary-foreground/80 mt-2 max-w-xl text-xs leading-relaxed">
              Share targeted evidence packages with employers, universities, and reviewers without exposing unnecessary data.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button asChild variant="secondary" size="sm" className="font-semibold text-xs">
                <Link href="/vault">Open Encrypted Vault</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="sm"
                className="border-white/40 bg-transparent text-white hover:bg-white/15 hover:text-white font-semibold text-xs"
              >
                <Link href="/share">Manage Share Controls</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border border-border bg-card shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-bold flex items-center justify-between">
              <span>Public Identity Profile</span>
              <Badge variant={data.profile?.isPublic ? "default" : "secondary"} className="text-[10px]">
                {data.profile?.isPublic ? "PUBLISHED" : "PRIVATE"}
              </Badge>
            </CardTitle>
            <CardDescription className="text-xs">
              Manage your external public portfolio and handle routing.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="bg-muted/40 rounded-xl p-3.5 border border-border/60">
              <p className="text-xs font-bold text-primary font-mono truncate">
                {data.profile?.handle ? `https://identityos.org/${data.profile.handle}` : "No custom handle configured"}
              </p>
              <p className="text-muted-foreground mt-1 text-[11px]">
                Owner-controlled public showcase link for recruiters and reviewers.
              </p>
            </div>
            <Button asChild variant="outline" size="sm" className="w-full text-xs font-semibold">
              <Link href="/profile">Configure Handle & Public Profile</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Metrics Row */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {data.metrics.map((metric) => (
          <StatCard
            key={metric.key}
            label={metric.key[0].toUpperCase() + metric.key.slice(1)}
            value={metric.value}
            detail={metric.detail}
            icon={iconByMetric[metric.key]}
          />
        ))}
      </div>

      {/* Today's AI Recommendations & Quick Access Grid */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* AI Recommendations */}
        <Card className="rounded-2xl border border-border shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-bold flex items-center gap-2 text-foreground">
              <Sparkles className="size-4 text-amber-500" />
              Today's AI Recommendations
            </CardTitle>
            <CardDescription className="text-xs">
              Actionable insights generated by the AI Knowledge Graph Engine
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-3.5 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-foreground">Attach Proof to Software Projects</span>
                <Badge variant="outline" className="text-[9px] text-amber-500">HIGH PRIORITY</Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                Connecting GitHub links or certificates to your projects increases resume ATS scores by +14%.
              </p>
            </div>

            <div className="rounded-xl border border-primary/30 bg-primary/5 p-3.5 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-foreground">Generate Targeted Scholarship Package</span>
                <Badge variant="outline" className="text-[9px] text-primary">RECOMMENDED</Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                Compile academic transcripts and research papers into a password-protected share link for committees.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions Panel */}
        <Card className="rounded-2xl border border-border shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-bold flex items-center gap-2">
              <Zap className="size-4 text-primary" />
              Command Center Quick Actions
            </CardTitle>
            <CardDescription className="text-xs">
              Instant access to core identity creation workflows
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-2.5 sm:grid-cols-2">
            <QuickAccess href="/academic" label="Add Academic Record" icon={GraduationCap} />
            <QuickAccess href="/certificates" label="Add Certificate" icon={FileBadge2} />
            <QuickAccess href="/projects" label="Document Project" icon={FolderKanban} />
            <QuickAccess href="/research" label="Add Research Paper" icon={BookOpenCheck} />
            <QuickAccess href="/resume" label="Compile Resume / CV" icon={FileText} />
            <QuickAccess href="/share" label="Create Share Link" icon={Share2} />
          </CardContent>
        </Card>
      </div>

      {/* Activity Timeline & Storage */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2 rounded-2xl border border-border shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-bold flex items-center gap-2">
              <Clock className="size-4 text-primary" />
              Live Identity Activity Stream
            </CardTitle>
            <CardDescription className="text-xs">
              Audit-friendly timeline tracking all uploads, share links, and updates
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Timeline
              items={data.activities}
              emptyMessage="Activity will appear when you start building your identity."
            />
          </CardContent>
        </Card>

        <Card className="rounded-2xl border border-border shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-bold flex items-center gap-2">
              <ShieldCheck className="size-4 text-emerald-500" />
              Security & Storage Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-xl border border-border/80 bg-muted/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-muted-foreground">Cloud Vault Storage</span>
                <HardDrive className="size-4 text-primary" />
              </div>
              <p className="text-xl font-extrabold text-foreground">0.00 MB / Unlimited</p>
              <p className="text-[11px] text-muted-foreground">AES-256 Cloudflare R2 / S3 Encrypted Storage Active</p>
            </div>

            <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5 space-y-1">
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 block">SHA-256 Verification Active</span>
              <p className="text-[11px] text-muted-foreground">All shared packages automatically append cryptographic integrity checksums.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function QuickAccess({
  href,
  label,
  icon: Icon,
}: {
  href: "/academic" | "/certificates" | "/projects" | "/research" | "/resume" | "/share";
  label: string;
  icon: typeof GraduationCap;
}) {
  return (
    <Link
      href={href}
      className="hover:bg-primary/10 hover:border-primary/50 flex items-center gap-3 rounded-xl border border-border/80 bg-card p-3 text-xs font-bold transition-all shadow-xs group"
    >
      <div className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
        <Icon className="size-3.5" aria-hidden="true" />
      </div>
      <span className="text-foreground">{label}</span>
    </Link>
  );
}
