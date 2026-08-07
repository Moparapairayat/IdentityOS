"use server";

import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { createSessionAndSetCookies } from "@/lib/auth/session";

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
      return { success: false, error: "No user account found matching this username or email." };
    }

    // 2. Credentials login is only valid for users with a credential password.
    const credentialAcc = user.accounts.find((a) => a.providerId === "credential");
    if (!credentialAcc?.password) {
      return { success: false, error: "This account is not configured for password sign in. Please use the correct login method." };
    }

    const inputHash = crypto.createHash("sha256").update(passwordInput).digest("hex");
    if (credentialAcc.password !== inputHash && credentialAcc.password !== passwordInput) {
      return { success: false, error: "Incorrect password. Please try again." };
    }

    // 3. Self-healing sync: Ensure the credential account identifier matches user.email
    await prisma.account.updateMany({
      where: { userId: user.id, providerId: "credential" },
      data: { accountId: user.email },
    });

    // 4. Create Session & Set Cookies
    await createSessionAndSetCookies({
      userId: user.id,
      durationMs: 7 * 24 * 60 * 60 * 1000,
    });

    return { success: true };
  } catch (err: any) {
    console.error("Credentials Sign-In Error:", err);
    return { success: false, error: err.message || "Failed to sign in." };
  }
}
