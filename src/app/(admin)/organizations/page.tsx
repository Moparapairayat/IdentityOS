import { OrganizationDirectoryView } from "@/features/organizations/components/organization-directory-view";

export const metadata = {
  title: "Organizations Directory | IdentityOS",
  description: "Centralized directory of your universities, employers, learning platforms, and certification authorities.",
};

export default function OrganizationsPage() {
  return <OrganizationDirectoryView />;
}
