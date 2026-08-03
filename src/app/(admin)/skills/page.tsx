import { Sparkles } from "lucide-react";
import { IdentityModulePage } from "@/features/identity/components/identity-module-page";
export default function Page() {
  return (
    <IdentityModulePage
      title="Skills"
      description="Map capabilities to the records that substantiate them."
      icon={Sparkles}
    />
  );
}
