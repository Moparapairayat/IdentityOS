import { PageHeader } from "@/components/ui/page-header";
import { ProfileForm } from "@/features/profile/components/profile-form";
import { requireOwner } from "@/lib/auth/require-owner";
import { prisma } from "@/lib/prisma";

export default async function ProfilePage() {
  const session = await requireOwner();
  const profile = await prisma.ownerProfile.findUnique({
    where: { userId: session.user.id },
  });
  return (
    <section className="space-y-7">
      <PageHeader
        eyebrow="Identity settings"
        title="Profile"
        description="Manage the personal and professional details that make up your identity."
      />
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
