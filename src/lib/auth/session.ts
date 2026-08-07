import type { NextRequest } from "next/server";
import { cookies } from "next/headers";
import crypto from "crypto";

import { prisma } from "@/lib/prisma";

export const SESSION_COOKIE_NAMES = [
  "identityos.session_token",
  "identityos_session_token",
  "better-auth.session_token",
] as const;

export function getSessionTokenFromRequest(request: NextRequest): string | null {
  for (const name of SESSION_COOKIE_NAMES) {
    const value = request.cookies.get(name)?.value;
    if (value) return value;
  }
  return null;
}

export async function getSessionTokenFromCookies(): Promise<string | null> {
  const cookieStore = await cookies();
  for (const name of SESSION_COOKIE_NAMES) {
    const value = cookieStore.get(name)?.value;
    if (value) return value;
  }
  return null;
}

export async function clearSessionCookies() {
  const cookieStore = await cookies();
  for (const name of SESSION_COOKIE_NAMES) {
    cookieStore.delete({ name, path: "/" });
  }
}

type CreateSessionOptions = {
  userId: string;
  durationMs: number;
  sessionToken?: string;
};

export async function createSessionAndSetCookies({ userId, durationMs, sessionToken }: CreateSessionOptions) {
  const token = sessionToken ?? `sess_${crypto.randomBytes(32).toString("hex")}`;
  const expiresAt = new Date(Date.now() + durationMs);

  await prisma.session.create({
    data: {
      id: `sess_${crypto.randomBytes(8).toString("hex")}`,
      userId,
      token,
      expiresAt,
    },
  });

  const cookieStore = await cookies();
  const cookieOptions = {
    path: "/",
    httpOnly: true,
    sameSite: "lax" as const,
    expires: expiresAt,
    secure: process.env.NODE_ENV === "production",
  };

  for (const name of SESSION_COOKIE_NAMES) {
    cookieStore.set(name, token, cookieOptions);
  }

  return { sessionToken: token, expiresAt };
}
