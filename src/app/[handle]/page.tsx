import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { resolvePublicShareByTokenAction } from "@/features/share/actions/share-actions";
import { PublicAccessPortal } from "@/features/share/components/public-access-portal";
import { siteConfig } from "@/config/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const decoded = decodeURIComponent(handle);
  const result = await resolvePublicShareByTokenAction(decoded);

  if (result.status === "NOT_FOUND" || !result.shareLink) {
    return {
      title: "Credential Access | IdentityOS",
      description: "Secure academic credential verification portal.",
    };
  }

  const title = `${result.shareLink.title || "Academic Passport Credential"} — IdentityOS`;
  const description =
    result.shareLink.description ||
    "Verified sovereign digital academic identity & credential vault.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      images: [siteConfig.ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [siteConfig.ogImage],
    },
  };
}

export default async function DynamicHandleAccessPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const decoded = decodeURIComponent(handle);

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
