"use server";

import { getServerEnv } from "@/lib/env";

export async function forgotPasswordAction(email: string) {
  try {
    const env = getServerEnv();
    const baseUrl = env.BETTER_AUTH_URL || "http://localhost:3000";

    const res = await fetch(`${baseUrl}/api/auth/forget-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, redirectTo: "/reset-password" }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      return { success: false, error: (data as any)?.message || "Failed to send reset email." };
    }

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to send reset email." };
  }
}
