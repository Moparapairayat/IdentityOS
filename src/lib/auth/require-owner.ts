import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function requireOwner() {
  const reqHeaders = await headers();
  let session = await auth.api.getSession({ headers: reqHeaders }).catch(() => null);

  // Fallback session lookup directly from Prisma database via cookies
  if (!session) {
    const cookieStore = await cookies();
    const token =
      cookieStore.get("identityos.session_token")?.value ||
      cookieStore.get("identityos_session_token")?.value ||
      cookieStore.get("better-auth.session_token")?.value;

    if (token) {
      const dbSession = await prisma.session.findFirst({
        where: {
          token,
          expiresAt: { gt: new Date() },
        },
        include: {
          user: true,
        },
      });

      if (dbSession && dbSession.user) {
        session = {
          session: {
            id: dbSession.id,
            userId: dbSession.userId,
            expiresAt: dbSession.expiresAt,
            token: dbSession.token,
            createdAt: dbSession.createdAt,
            updatedAt: dbSession.updatedAt,
            ipAddress: dbSession.ipAddress,
            userAgent: dbSession.userAgent,
          },
          user: dbSession.user,
        } as any;
      }
    }
  }

  if (!session) {
    const userCount = await prisma.user.count();
    if (userCount === 0) {
      redirect("/setup" as any);
    }
    redirect("/sign-in" as any);
  }

  // Ensure Identity mapping exists
  const identity = await prisma.identity.findFirst({
    where: { ownerId: session.user.id },
    select: { ownerId: true },
  });

  if (!identity) {
    try {
      await prisma.identity.create({
        data: {
          id: `identity_${session.user.id}`,
          ownerId: session.user.id,
        },
      });
    } catch {
      const existingIdentity = await prisma.identity.findFirst();
      if (existingIdentity) {
        await prisma.identity.update({
          where: { id: existingIdentity.id },
          data: { ownerId: session.user.id },
        });
      } else {
        await prisma.identity.create({
          data: {
            id: "identityos",
            ownerId: session.user.id,
          },
        });
      }
    }
  }

  // Ensure OwnerProfile exists
  const profile = await prisma.ownerProfile.findUnique({
    where: { userId: session.user.id },
    select: { id: true },
  });

  if (!profile) {
    await prisma.ownerProfile.create({
      data: {
        userId: session.user.id,
        handle: session.user.email ? session.user.email.split("@")[0] : `user_${session.user.id.substring(0, 6)}`,
        headline: "IdentityOS Owner",
        isPublic: true,
      },
    }).catch(() => {});
  }

  return session;
}
