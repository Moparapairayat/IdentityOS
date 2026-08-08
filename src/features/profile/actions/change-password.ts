"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { requireOwner } from "@/lib/auth/require-owner";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function changePassword(formData: {
  currentPassword?: string;
  newPassword: string;
  confirmPassword: string;
}) {
  const session = await requireOwner();

  if (!formData.newPassword || formData.newPassword.length < 6) {
    return { success: false, error: "New password must be at least 6 characters long." };
  }

  if (formData.newPassword !== formData.confirmPassword) {
    return { success: false, error: "New password and confirm password do not match." };
  }

  try {
    const reqHeaders = await headers();
    
    // Try updating password via BetterAuth changePassword / setPassword API
    if (formData.currentPassword) {
      await auth.api.changePassword({
        body: {
          currentPassword: formData.currentPassword,
          newPassword: formData.newPassword,
          revokeOtherSessions: false,
        },
        headers: reqHeaders,
      });
    } else {
      try {
        await auth.api.setPassword({
          body: {
            newPassword: formData.newPassword,
          },
          headers: reqHeaders,
        });
      } catch {
        await auth.api.changePassword({
          body: {
            currentPassword: "",
            newPassword: formData.newPassword,
          },
          headers: reqHeaders,
        });
      }
    }

    // Log security audit trail
    await prisma.systemAuditLog.create({
      data: {
        userId: session.user.id,
        action: "PASSWORD_CHANGED",
        resource: "Security Credentials",
        details: "User changed account security password successfully.",
      },
    });

    revalidatePath("/profile");
    return { success: true, message: "Password updated successfully!" };
  } catch (err: any) {
    console.error("Failed to change password:", err);
    return {
      success: false,
      error: err.message || "Failed to update password. Check your current password and try again.",
    };
  }
}
