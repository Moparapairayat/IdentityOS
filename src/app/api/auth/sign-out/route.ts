import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { clearSessionCookies, getSessionTokenFromCookies } from "@/lib/auth/session";

export async function POST() {
  const token = await getSessionTokenFromCookies();

  if (token) {
    await prisma.session.deleteMany({ where: { token } }).catch(() => null);
  }

  await clearSessionCookies();

  return NextResponse.json({ success: true });
}
