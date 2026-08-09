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

    let credentialAcc = user.accounts.find((a) => a.providerId === "credential");

    if (!credentialAcc) {
      // If user has other provider accounts (e.g., google, github), prompt for social sign in
      if (user.accounts.length > 0) {
        return { success: false, error: "This account is configured for social sign in. Please log in with Google or GitHub." };
      }

      // Self-healing: If user was created via setup wizard without an Account record, link password now
      if (!passwordInput || passwordInput.trim().length === 0) {
        return { success: false, error: "Password is required." };
      }
      const salt = crypto.randomBytes(16).toString("hex");
      const hashedPassword = `${salt}:${crypto.scryptSync(passwordInput, salt, 64).toString("hex")}`;
      credentialAcc = await prisma.account.create({
        data: {
          id: `acc_${user.id}_${Date.now()}`,
          userId: user.id,
          accountId: user.email,
          providerId: "credential",
          password: hashedPassword,
        },
      });
    } else {
      if (!credentialAcc.password) {
        return { success: false, error: "This account is not configured for password sign in. Please use the correct login method." };
      }

      let isPasswordCorrect = false;
      const storedPassword = credentialAcc.password;

      if (storedPassword.includes(":")) {
        const [salt, storedHash] = storedPassword.split(":");
        if (salt && storedHash) {
          const derivedHash = crypto.scryptSync(passwordInput, salt, 64).toString("hex");
          if (derivedHash === storedHash) {
            isPasswordCorrect = true;
          }
        }
      }

      const inputHash = crypto.createHash("sha256").update(passwordInput).digest("hex");
      if (storedPassword === inputHash || storedPassword === passwordInput) {
        isPasswordCorrect = true;
      }

      if (!isPasswordCorrect) {
        return { success: false, error: "Incorrect password. Please try again." };
      }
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
