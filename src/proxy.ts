import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getSessionTokenFromRequest } from "@/lib/auth/session";

const publicRoutes = [
  "/sign-in",
  "/setup",
  "/forgot-password",
  "/reset-password",
  "/privacy",
  "/_next/static",
  "/favicon.ico",
  "/icon.svg",
  "/icon.png",
  "/apple-icon.png",
  "/og-image.png",
  "/site.webmanifest",
  "/robots.txt",
  "/sitemap.xml",
];

const apiPublicRoutes = [
  "/api/setup/status",
  "/api/share/access",
  "/api/auth",
  "/api/wallet",
];

function isPublicRoute(pathname: string): boolean {
  if (publicRoutes.some((route) => pathname === route || pathname.startsWith(route))) {
    return true;
  }
  if (pathname.startsWith("/api/")) {
    return apiPublicRoutes.some((route) => pathname === route || pathname.startsWith(route));
  }
  return false;
}

function unauthorizedResponse(request: NextRequest, pathname: string) {
  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const signInUrl = new URL("/sign-in", request.url);
  signInUrl.searchParams.set("redirect", pathname);
  return NextResponse.redirect(signInUrl);
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isPublicRoute(pathname)) {
    return NextResponse.next();
  }

  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session?.user?.id) {
      const token = getSessionTokenFromRequest(request);

      if (token) {
        const dbSession = await prisma.session.findUnique({
          where: { token },
          select: {
            expiresAt: true,
            user: { select: { id: true } },
          },
        });

        if (dbSession?.user?.id && dbSession.expiresAt > new Date()) {
          return NextResponse.next();
        }
      }

      return unauthorizedResponse(request, pathname);
    }

    return NextResponse.next();
  } catch (error) {
    const token = getSessionTokenFromRequest(request);

    if (token) {
      const dbSession = await prisma.session.findUnique({
        where: { token },
        select: {
          expiresAt: true,
          user: { select: { id: true } },
        },
      });

      if (dbSession?.user?.id && dbSession.expiresAt > new Date()) {
        return NextResponse.next();
      }
    }

    console.error("Proxy auth error:", error);
    return unauthorizedResponse(request, pathname);
  }
}

export const config = {
  runtime: "nodejs",
  matcher: [
    "/((?!_next/static|_next/image|api/auth|api/setup/status|api/share/access|api/wallet).*)",
  ],
};
