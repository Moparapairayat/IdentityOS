import { Presentation } from "lucide-react";
import { IdentityModulePage } from "@/features/identity/components/identity-module-page";
export default function Page() {
  return (
    <IdentityModulePage
      title="Portfolio"
      description="Curate work and evidence into a considered professional portfolio."
      icon={Presentation}
    />
  );
}
