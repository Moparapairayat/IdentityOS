import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getNotifications, getUnreadNotificationCount } from "@/features/system/services/system-service";
import { getSessionTokenFromRequest } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const reqHeaders = await headers();
    let session = await auth.api.getSession({ headers: reqHeaders }).catch(() => null);
    let userId = session?.user?.id;

    if (!userId) {
      const token = getSessionTokenFromRequest(request);
      if (token) {
        const dbSession = await prisma.session.findUnique({
          where: { token },
          select: { userId: true, expiresAt: true },
        });
        if (dbSession?.userId && dbSession.expiresAt > new Date()) {
          userId = dbSession.userId;
        }
      }
    }

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [notifications, unreadCount] = await Promise.all([
      getNotifications(userId),
      getUnreadNotificationCount(userId),
    ]);

    return NextResponse.json({
      success: true,
      unreadCount,
      notifications,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error("Notification Poll Error:", error);
    return NextResponse.json({ error: error.message || "Failed to fetch notifications" }, { status: 500 });
  }
}
