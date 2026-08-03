import { FolderKanban } from "lucide-react";
import { IdentityModulePage } from "@/features/identity/components/identity-module-page";
export default function Page() {
  return (
    <IdentityModulePage
      title="Projects"
      description="Connect the work you shipped to evidence of your contribution."
      icon={FolderKanban}
    />
  );
}
