"use client";

import Link from "next/link";
import type { Route } from "next";
import { ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";

import { navigationGroups } from "@/constants/navigation";

const titleByPath = new Map(
  navigationGroups.flatMap((group) => group.items.map((item) => [item.href, item.label])),
);

export function Breadcrumbs() {
  const pathname = usePathname();
  const title = titleByPath.get(pathname as Route) ?? "Workspace";
  return (
    <nav
      aria-label="Breadcrumb"
      className="text-muted-foreground hidden items-center gap-1.5 text-sm md:flex"
    >
      <Link href="/dashboard" className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 rounded-sm">
        IdentityOS
      </Link>
      <ChevronRight className="size-3.5" aria-hidden="true" />
      <span className="text-foreground font-medium" aria-current="page">
        {title}
      </span>
    </nav>
  );
}
