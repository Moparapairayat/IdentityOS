import { BriefcaseBusiness } from "lucide-react";
import { IdentityModulePage } from "@/features/identity/components/identity-module-page";
export default function Page() {
  return (
    <IdentityModulePage
      title="Professional Profiles"
      description="Manage trusted professional identities without duplicating your story."
      icon={BriefcaseBusiness}
    />
  );
}
