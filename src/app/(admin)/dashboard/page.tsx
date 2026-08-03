import { DashboardPage } from "@/features/dashboard/components/dashboard-page";
import { requireOwner } from "@/lib/auth/require-owner";

export default async function Page() {
  const session = await requireOwner();
  return <DashboardPage userId={session.user.id} name={session.user.name} avatarUrl={session.user.image} />;
}
