import { Share2 } from "lucide-react";
import { IdentityModulePage } from "@/features/identity/components/identity-module-page";
export default function Page() {
  return (
    <IdentityModulePage
      title="Share Center"
      description="Create controlled, revocable access paths for trusted recipients."
      icon={Share2}
    />
  );
}
