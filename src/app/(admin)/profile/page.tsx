import { PageHeader } from "@/components/ui/page-header";
import { ProfileForm } from "@/features/profile/components/profile-form";
import { requireOwner } from "@/lib/auth/require-owner";
import { prisma } from "@/lib/prisma";
import { ShieldCheck, UserCheck, LockKeyhole, ArrowUpRight } from "lucide-react";

const RibbonBg = ({ white = false }: { white?: boolean }) => (
  <svg
    viewBox="0 0 200 100"
    className="absolute inset-0 size-full pointer-events-none"
    preserveAspectRatio="none"
    style={{ opacity: white ? 0.45 : 0.35 }}
  >
    {[...Array(14)].map((_, i) => (
      <path
        key={i}
        d={`M -30 ${20 + i * 6} C 50 ${-15 + i * 2.5}, 120 ${100 + i * 3}, 230 ${10 + i * 7}`}
        fill="none"
        stroke={
          white
            ? `rgba(255, 255, 255, ${0.05 + (i % 6) * 0.035})`
            : `rgba(28, 120, 76, ${0.08 + (i % 6) * 0.04})`
        }
        strokeWidth={1.4 + i * 0.25}
      />
    ))}
  </svg>
);

export default async function ProfilePage() {
  const session = await requireOwner();
  const profile = await prisma.ownerProfile.findUnique({
    where: { userId: session.user.id },
  });

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="IdentityOS Root Profile Matrix"
        title="Profile & Sovereign Identity"
        description="Manage your personal, professional, and cryptographic details attached to your root digital identity."
      />

      {/* Signature Wavy Ribbon Swirl Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Card 1: Highlight Card */}
        <div className="rounded-3xl bg-emerald-800 dark:bg-emerald-900 text-white p-5 h-[145px] shadow-md flex flex-col justify-between relative overflow-hidden group">
          <RibbonBg white />
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-xs font-semibold text-emerald-100/90">Identity Handle Status</span>
            <div className="flex size-8 items-center justify-center rounded-full bg-white/15 text-white group-hover:scale-110 transition-transform">
              <ArrowUpRight className="size-4" />
            </div>
          </div>
          <div className="relative z-10 space-y-2">
            <span className="text-3xl font-extrabold text-white tracking-tight leading-none truncate block">
              @{profile?.handle || "identity.id"}
            </span>
            <div className="flex items-center gap-2 text-[10px] text-emerald-200">
              <span className="inline-flex items-center rounded-full bg-emerald-600/90 px-2.5 py-0.5 font-bold text-white text-[10px]">Verified Handle</span>
              <span>Root CA Signed</span>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="rounded-3xl border border-border/80 bg-card p-5 h-[145px] shadow-sm flex flex-col justify-between relative overflow-hidden group hover:border-emerald-600/40 transition-colors">
          <RibbonBg />
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">Identity Health Score</span>
            <div className="flex size-8 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 group-hover:scale-110 transition-transform">
              <ShieldCheck className="size-4" />
            </div>
          </div>
          <div className="relative z-10 space-y-2">
            <span className="text-5xl font-extrabold text-foreground tracking-tight leading-none">98%</span>
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
              <span className="inline-flex items-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2.5 py-0.5 font-bold text-[10px]">Optimal</span>
              <span>Complete Proofs</span>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="rounded-3xl border border-border/80 bg-card p-5 h-[145px] shadow-sm flex flex-col justify-between relative overflow-hidden group hover:border-emerald-600/40 transition-colors">
          <RibbonBg />
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">Passport Verification</span>
            <div className="flex size-8 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 group-hover:scale-110 transition-transform">
              <UserCheck className="size-4" />
            </div>
          </div>
          <div className="relative z-10 space-y-2">
            <span className="text-3xl font-extrabold text-foreground tracking-tight leading-none">ACTIVE</span>
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
              <span className="inline-flex items-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2.5 py-0.5 font-bold text-[10px]">Passport No. IOS-994827</span>
              <span>QR Sealed</span>
            </div>
          </div>
        </div>

        {/* Card 4 */}
        <div className="rounded-3xl border border-border/80 bg-card p-5 h-[145px] shadow-sm flex flex-col justify-between relative overflow-hidden group hover:border-emerald-600/40 transition-colors">
          <RibbonBg />
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">Zero Trust Security</span>
            <div className="flex size-8 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 group-hover:scale-110 transition-transform">
              <LockKeyhole className="size-4" />
            </div>
          </div>
          <div className="relative z-10 space-y-2">
            <span className="text-3xl font-extrabold text-foreground tracking-tight leading-none">AES-256</span>
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
              <span className="inline-flex items-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2.5 py-0.5 font-bold text-[10px]">Cloudflare R2</span>
              <span>Encrypted</span>
            </div>
          </div>
        </div>
      </div>

      <ProfileForm
        initialValues={{
          name: session.user.name,
          handle: profile?.handle ?? "",
          headline: profile?.headline ?? "",
          bio: profile?.bio ?? "",
          location: profile?.location ?? "",
          phone: profile?.phone ?? "",
          image: session.user.image ?? "",
          website: profile?.website ?? "",
          linkedIn: profile?.linkedIn ?? "",
          github: profile?.github ?? "",
          languages: profile?.languages ?? [],
          isPublic: profile?.isPublic ?? false,
        }}
      />
    </section>
  );
}
