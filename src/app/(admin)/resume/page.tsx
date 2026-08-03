import { FileText } from "lucide-react";
import { IdentityModulePage } from "@/features/identity/components/identity-module-page";
export default function Page() {
  return (
    <IdentityModulePage
      title="Resume"
      description="Create tailored representations from one source of truth."
      icon={FileText}
    />
  );
}
