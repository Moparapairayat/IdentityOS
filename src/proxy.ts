import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const protectedPrefixes = [
  "/dashboard",
  "/profile",
  "/academic",
  "/transcript",
  "/certificates",
  "/research",
  "/projects",
  "/professional",
  "/skills",
  "/achievements",
  "/career",
  "/resume",
  "/portfolio",
  "/vault",
  "/share",
  "/analytics",
  "/settings",
];

export function proxy(request: NextRequest) {
  const isProtected = protectedPrefixes.some(
    (prefix) =>
      request.nextUrl.pathname === prefix ||
      request.nextUrl.pathname.startsWith(`${prefix}/`),
  );
  if (!isProtected) return NextResponse.next();
  const hasSession =
    request.cookies.has("identityos.session_token") ||
    request.cookies.has("__Secure-identityos.session_token");
  if (!hasSession) return NextResponse.redirect(new URL("/sign-in", request.url));
  return NextResponse.next();
}

export const config = { matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"] };
