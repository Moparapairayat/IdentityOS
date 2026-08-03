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
    <section className="space-y-7">
      <PageHeader
        eyebrow="Private identity workspace"
        title={`Good to see you, ${firstName}.`}
        description="Build a complete, trustworthy picture of your work and share it on your terms."
        actions={
          <Button asChild>
            <Link href="/profile">
              <Plus className="size-4" aria-hidden="true" /> Complete profile
            </Link>
          </Button>
        }
      />
      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <Card className="from-primary to-primary/80 text-primary-foreground overflow-hidden bg-gradient-to-br">
          <CardContent className="p-6 sm:p-7">
            <Badge className="bg-white/15 text-white">Identity overview</Badge>
            <h2 className="mt-5 max-w-lg text-2xl font-semibold tracking-[-0.035em]">
              Your evidence is private until you choose to share it.
            </h2>
            <p className="text-primary-foreground/75 mt-3 max-w-xl text-sm leading-6">
              IdentityOS keeps your achievements, records, and professional proof in one
              owner-controlled workspace.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              <Button asChild variant="secondary">
                <Link href="/vault">Open vault</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <Link href="/share">Manage sharing</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Public profile</CardTitle>
            <CardDescription>
              Your profile is {data.profile?.isPublic ? "published" : "private"}.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-secondary rounded-lg p-4">
              <p className="text-sm font-medium">
                {data.profile?.handle
                  ? `identityos.app/${data.profile.handle}`
                  : "Choose a public handle"}
              </p>
              <p className="text-muted-foreground mt-1 text-xs leading-5">
                Publishing is always optional and stays under your control.
              </p>
            </div>
            <Button asChild variant="ghost" className="mt-3 px-0">
              <Link href="/profile">Manage profile</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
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
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
            <CardDescription>
              Audit-friendly activity across your identity workspace.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Timeline
              items={data.activities}
              emptyMessage="Activity will appear when you start building your identity."
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Quick access</CardTitle>
            <CardDescription>
              Continue building the parts of your identity that matter most.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-2 sm:grid-cols-2">
            <QuickAccess
              href="/academic"
              label="Add academic record"
              icon={GraduationCap}
            />
            <QuickAccess href="/certificates" label="Add certificate" icon={FileBadge2} />
            <QuickAccess href="/projects" label="Document project" icon={FolderKanban} />
            <QuickAccess href="/share" label="Create share link" icon={Share2} />
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Storage usage</CardTitle>
          </CardHeader>
          <CardContent>
            <HardDrive className="text-muted-foreground size-5" aria-hidden="true" />
            <p className="mt-3 text-2xl font-semibold">0 B</p>
            <p className="text-muted-foreground mt-1 text-sm">
              Storage allocation begins when the Vault is configured.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent uploads</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground py-4 text-sm">
              No evidence has been uploaded.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent shares</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground py-4 text-sm">
              No permission links have been created.
            </p>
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
  href: "/academic" | "/certificates" | "/projects" | "/share";
  label: string;
  icon: typeof GraduationCap;
}) {
  return (
    <Link
      href={href}
      className="hover:bg-accent flex items-center gap-3 rounded-lg border p-3 text-sm font-medium transition-colors"
    >
      <Icon className="text-muted-foreground size-4" aria-hidden="true" />
      {label}
    </Link>
  );
}
