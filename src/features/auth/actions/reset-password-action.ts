"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function resetPasswordAction(newPassword: string, token: string) {
  try {
    await auth.api.resetPassword({
      body: { newPassword, token },
      headers: await headers(),
    });
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to reset password." };
  }
}
