import { BarChart3 } from "lucide-react";
import { IdentityModulePage } from "@/features/identity/components/identity-module-page";
export default function Page() {
  return (
    <IdentityModulePage
      title="Analytics"
      description="Understand how and when your authorized identity links are used."
      icon={BarChart3}
    />
  );
}
