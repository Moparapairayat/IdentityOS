import { Award } from "lucide-react";
import { IdentityModulePage } from "@/features/identity/components/identity-module-page";
export default function Page() {
  return (
    <IdentityModulePage
      title="Achievements"
      description="Keep recognitions and milestones attached to their proof."
      icon={Award}
    />
  );
}
