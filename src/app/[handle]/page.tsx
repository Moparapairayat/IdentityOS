import { notFound } from "next/navigation";
import { resolvePublicShareByTokenAction } from "@/features/share/actions/share-actions";
import { PublicAccessPortal } from "@/features/share/components/public-access-portal";

export default async function DynamicHandleAccessPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const decoded = decodeURIComponent(handle);

  // Reserved static top-level routes fallback (just in case)
  const reservedRoutes = [
    "dashboard",
    "profile",
    "projects",
    "research",
    "certificates",
    "academic",
    "skills",
    "vault",
    "share",
    "settings",
    "setup",
    "transcript",
    "portfolio",
    "career",
    "resume",
    "sign-in",
    "api",
    "access",
    "favicon.ico",
    "robots.txt",
    "sitemap.xml",
  ];

  const cleanLower = decoded.toLowerCase().replace(/^@+/, "");
  if (reservedRoutes.includes(cleanLower)) {
    notFound();
  }

  const initialResult = await resolvePublicShareByTokenAction(decoded);

  if (initialResult.status === "NOT_FOUND") {
    notFound();
  }

  return <PublicAccessPortal initialResult={initialResult} token={decoded} />;
}
