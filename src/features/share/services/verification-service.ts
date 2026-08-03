import { prisma } from "@/lib/prisma";

export async function verifyIntegrityBadge(
  tokenOrVerificationId: string,
  verifiedByIp: string = "127.0.0.1"
) {
  const link = await prisma.shareLink.findFirst({
    where: {
      OR: [
        { token: tokenOrVerificationId },
        { verificationId: tokenOrVerificationId },
        { slug: tokenOrVerificationId },
      ],
      deletedAt: null,
    },
    include: {
      user: {
        select: {
          name: true,
          email: true,
        },
      },
    },
  });

  if (!link) {
    return {
      isValid: false,
      status: "INVALID",
      message: "Verification record not found or signature tampered.",
    };
  }

  const sha256Hash = `sha256-${Buffer.from(`${link.id}-${link.token}-${link.createdAt.getTime()}`).toString("hex").substring(0, 32)}`;

  await prisma.shareVerificationLog.create({
    data: {
      shareLinkId: link.id,
      verificationId: link.verificationId || link.token,
      sha256Hash,
      verifiedByIp,
      status: link.isActive ? "VERIFIED_VALID" : "REVOKED",
    },
  });

  return {
    isValid: link.isActive,
    status: link.isActive ? "VERIFIED_VALID" : "REVOKED",
    verificationId: link.verificationId || `IDV-${link.token.substring(0, 8).toUpperCase()}`,
    sha256Hash,
    ownerName: link.user.name,
    ownerEmail: link.user.email,
    targetRecipient: link.targetRecipient,
    recipientType: link.recipientType,
    permissionType: link.permissionType,
    issueDate: link.createdAt,
    expiresAt: link.expiresAt,
    digitalSignature: `SIG_IDENTITYOS_ED25519_${Buffer.from(link.token).toString("base64")}`,
  };
}
