import { redirect } from "next/navigation";
import { getSetupStatus } from "@/features/setup/services/setup-service";
import { SetupWizard } from "@/features/setup/components/setup-wizard";

export const metadata = {
  title: "Setup Wizard | IdentityOS",
  description: "Initial setup wizard for configuring master admin credentials and IdentityOS node.",
};

export default async function SetupPage({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string; force?: string }>;
}) {
  const status = await getSetupStatus();
  const params = await searchParams;
  const isPreview = params.preview === "true" || params.force === "true";

  // If system is already set up and not in preview mode, redirect to dashboard
  if (!status.isSetupRequired && !isPreview) {
    redirect("/dashboard" as any);
  }

  return <SetupWizard isPreview={isPreview} />;
}
