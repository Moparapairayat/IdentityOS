import Link from "next/link";

import { IdentityOSMark } from "@/components/brand/identityos-mark";

export function IdentityOSLogo() {
  return (
    <Link
      href="/dashboard"
      className="focus-visible:ring-ring flex items-center gap-3 rounded-md focus-visible:ring-2 focus-visible:outline-none"
    >
      <IdentityOSMark />
      <span className="text-base font-semibold tracking-[-0.02em]">IdentityOS</span>
    </Link>
  );
}
