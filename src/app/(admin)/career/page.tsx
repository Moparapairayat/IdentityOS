import { ChartNoAxesCombined } from "lucide-react";
import { IdentityModulePage } from "@/features/identity/components/identity-module-page";
export default function Page() {
  return (
    <IdentityModulePage
      title="Career"
      description="Use verified experience to guide thoughtful career decisions."
      icon={ChartNoAxesCombined}
    />
  );
}
