import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { getSessionTokenFromCookies } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";

export async function requireOwner() {
  const reqHeaders = await headers();
  let session = await auth.api.getSession({ headers: reqHeaders }).catch(() => null);

  if (!session?.user?.id) {
    const token = await getSessionTokenFromCookies();

    if (token) {
      const dbSession = await prisma.session.findUnique({
        where: { token },
        select: {
          expiresAt: true,
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              image: true,
            },
          },
        },
      });

      if (dbSession?.user?.id && dbSession.expiresAt > new Date()) {
        session = {
          user: dbSession.user,
          session: {
            token,
            expiresAt: dbSession.expiresAt,
          },
        } as any;
      }
    }
  }

  if (!session) {
    const userCount = await prisma.user.count();
    if (userCount === 0) {
      redirect("/setup");
    }
    redirect("/sign-in");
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
    } catch (err) {
      console.error("Failed to create identity mapping:", err);
      const currentIdentity = await prisma.identity.findUnique({
        where: { ownerId: session.user.id },
        select: { ownerId: true },
      });

      if (!currentIdentity) {
        throw new Error("Identity ownership metadata is missing or corrupted.");
      }
    }
  }

  // Ensure OwnerProfile exists
  const profile = await prisma.ownerProfile.findUnique({
    where: { userId: session.user.id },
    select: { id: true },
  });

  if (!profile) {
    try {
      await prisma.ownerProfile.create({
        data: {
          userId: session.user.id,
          handle: session.user.email ? session.user.email.split("@")[0] : `user_${session.user.id.substring(0, 6)}`,
          headline: "IdentityOS Owner",
          isPublic: true,
        },
      });
    } catch (err) {
      console.error("Failed to create owner profile:", err);
      const currentProfile = await prisma.ownerProfile.findUnique({
        where: { userId: session.user.id },
        select: { id: true },
      });

      if (!currentProfile) {
        throw new Error("Owner profile metadata is missing or corrupted.");
      }
    }
  }

  return session;
}
