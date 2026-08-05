"use server";

import crypto from "crypto";
import { revalidatePath } from "next/cache";
import { requireOwner } from "@/lib/auth/require-owner";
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

  // Find user's credential account or create if missing
  const existingAccount = await prisma.account.findFirst({
    where: { userId: session.user.id },
  });

  // SHA-256 password hash for account security credential
  const passwordHash = crypto.createHash("sha256").update(formData.newPassword).digest("hex");

  if (existingAccount) {
    await prisma.account.update({
      where: { id: existingAccount.id },
      data: { password: passwordHash },
    });
  } else {
    await prisma.account.create({
      data: {
        id: `acc_${session.user.id}`,
        userId: session.user.id,
        accountId: session.user.email,
        providerId: "credential",
        password: passwordHash,
      },
    });
  }

  revalidatePath("/profile");
  return { success: true, message: "Password updated successfully!" };
}
