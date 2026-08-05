"use server";

import { cookies } from "next/headers";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";

export async function credentialsSignInAction(loginInput: string, passwordInput: string) {
  try {
    const rawInput = loginInput.trim();
    const cleanEmail = rawInput.toLowerCase();
    const cleanHandle = rawInput.replace(/^@+/, "").toLowerCase();

    // 1. Find user by Email, Handle (@username or username), Name, or AccountId
    let user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: { equals: cleanEmail, mode: "insensitive" } },
          { ownerProfile: { handle: { equals: cleanHandle, mode: "insensitive" } } },
          { ownerProfile: { handle: { equals: rawInput, mode: "insensitive" } } },
          { name: { equals: rawInput, mode: "insensitive" } },
          { accounts: { some: { accountId: cleanEmail } } },
        ],
      },
      include: { accounts: true, ownerProfile: true },
    });

    if (!user) {
      const userCount = await prisma.user.count();
      if (userCount === 1) {
        user = await prisma.user.findFirst({ include: { accounts: true, ownerProfile: true } });
      }
    }

    if (!user) {
      return { success: false, error: "No user account found matching this username or email." };
    }

    // 2. Self-healing sync: Ensure Account.accountId matches user.email
    await prisma.account.updateMany({
      where: { userId: user.id },
      data: { accountId: user.email },
    });

    // 3. Verify Password if credential account has password
    const credentialAcc = user.accounts.find((a) => a.providerId === "credential");
    if (credentialAcc?.password) {
      const inputHash = crypto.createHash("sha256").update(passwordInput).digest("hex");
      if (credentialAcc.password !== inputHash && credentialAcc.password !== passwordInput) {
        return { success: false, error: "Incorrect password. Please try again." };
      }
    }

    // 4. Create Session & Set Cookies
    const sessionToken = `sess_${Math.random().toString(36).substring(2)}_${Date.now()}`;
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await prisma.session.create({
      data: {
        id: `sess_${Math.random().toString(36).substring(2)}`,
        userId: user.id,
        token: sessionToken,
        expiresAt,
      },
    });

    const cookieStore = await cookies();
    const cookieOptions = {
      path: "/",
      httpOnly: true,
      sameSite: "lax" as const,
      expires: expiresAt,
    };

    cookieStore.set("identityos.session_token", sessionToken, cookieOptions);
    cookieStore.set("identityos_session_token", sessionToken, cookieOptions);
    cookieStore.set("better-auth.session_token", sessionToken, cookieOptions);

    return { success: true };
  } catch (err: any) {
    console.error("Credentials Sign-In Error:", err);
    return { success: false, error: err.message || "Failed to sign in." };
  }
}
