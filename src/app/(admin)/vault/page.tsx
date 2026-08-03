import { LockKeyhole } from "lucide-react";
import { IdentityModulePage } from "@/features/identity/components/identity-module-page";
export default function Page() {
  return (
    <IdentityModulePage
      title="Vault"
      description="Keep sensitive identity evidence protected and organized."
      icon={LockKeyhole}
    />
  );
}
