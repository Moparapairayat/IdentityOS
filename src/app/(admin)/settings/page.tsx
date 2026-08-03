import { Settings } from "lucide-react";
import { IdentityModulePage } from "@/features/identity/components/identity-module-page";
export default function Page() {
  return (
    <IdentityModulePage
      title="Settings"
      description="Manage security, preferences, and identity-wide controls."
      icon={Settings}
    />
  );
}
