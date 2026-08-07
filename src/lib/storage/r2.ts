import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
  HeadObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { getServerEnv } from "@/lib/env";

export interface R2UploadOptions {
  key: string;
  fileBuffer: Buffer;
  contentType: string;
  metadata?: Record<string, string>;
}

export interface PresignedUrlOptions {
  key: string;
  contentType?: string;
  expiresInSeconds?: number;
}

const env = getServerEnv();

export function isR2Configured(): boolean {
  const accountId = env.R2_ACCOUNT_ID;
  const accessKeyId = env.R2_ACCESS_KEY_ID;
  const secretAccessKey = env.R2_SECRET_ACCESS_KEY;
  const bucket = env.R2_BUCKET;

  return Boolean(accountId && accessKeyId && secretAccessKey && bucket);
}

function getR2Client(): S3Client {
  const accountId = env.R2_ACCOUNT_ID;
  const accessKeyId = env.R2_ACCESS_KEY_ID;
  const secretAccessKey = env.R2_SECRET_ACCESS_KEY;

  if (!accountId || !accessKeyId || !secretAccessKey) {
    throw new Error(
      "Cloudflare R2 is missing required configuration credentials (R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY)."
    );
  }

  return new S3Client({
    region: "auto",
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId,
      secretAccessKey,
    },
  });
}

export function getPublicFileUrlR2(key: string): string {
  const publicUrl = env.R2_PUBLIC_URL?.replace(/\/$/, "");
  const bucket = env.R2_BUCKET || "identityos-vault";

  if (publicUrl) {
    return `${publicUrl}/${key}`;
  }

  return `https://${bucket}.r2.dev/${key}`;
}

export async function uploadFileToR2(options: R2UploadOptions) {
  const { key, fileBuffer, contentType, metadata } = options;
  const bucket = env.R2_BUCKET;

  if (!isR2Configured() || !bucket) {
    console.warn("Cloudflare R2 credentials not fully set. Returning simulated upload URL.");
    return {
      success: true,
      provider: "MOCK_STORAGE",
      key,
      url: `https://vault.identityos.dev/docs/${key}`,
      size: fileBuffer.length,
      contentType,
      uploadedAt: new Date().toISOString(),
    };
  }

  const client = getR2Client();
  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key,
    Body: fileBuffer,
    ContentType: contentType,
    Metadata: metadata,
  });

  await client.send(command);

  return {
    success: true,
    provider: "CLOUDFLARE_R2",
    key,
    bucket,
    url: getPublicFileUrlR2(key),
    size: fileBuffer.length,
    contentType,
    uploadedAt: new Date().toISOString(),
  };
}

export async function getPresignedUploadUrlR2(options: PresignedUrlOptions) {
  const { key, contentType = "application/octet-stream", expiresInSeconds = 3600 } = options;
  const bucket = env.R2_BUCKET;

  if (!isR2Configured() || !bucket) {
    return {
      presignedUrl: `https://vault.identityos.dev/api/mock-upload?key=${encodeURIComponent(key)}`,
      fileUrl: `https://vault.identityos.dev/docs/${key}`,
      expiresInSeconds,
      provider: "MOCK_STORAGE",
    };
  }

  const client = getR2Client();
  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key,
    ContentType: contentType,
  });

  const presignedUrl = await getSignedUrl(client, command, { expiresIn: expiresInSeconds });

  return {
    presignedUrl,
    fileUrl: getPublicFileUrlR2(key),
    expiresInSeconds,
    provider: "CLOUDFLARE_R2",
  };
}

export async function getPresignedDownloadUrlR2(options: PresignedUrlOptions) {
  const { key, expiresInSeconds = 3600 } = options;
  const bucket = env.R2_BUCKET;

  if (!isR2Configured() || !bucket) {
    return {
      downloadUrl: getPublicFileUrlR2(key),
      expiresInSeconds,
      provider: "MOCK_STORAGE",
    };
  }

  const client = getR2Client();
  const command = new GetObjectCommand({
    Bucket: bucket,
    Key: key,
  });

  const downloadUrl = await getSignedUrl(client, command, { expiresIn: expiresInSeconds });

  return {
    downloadUrl,
    expiresInSeconds,
    provider: "CLOUDFLARE_R2",
  };
}

export async function deleteFileFromR2(key: string) {
  const bucket = env.R2_BUCKET;

  if (!isR2Configured() || !bucket) {
    return { success: true, provider: "MOCK_STORAGE", deletedKey: key };
  }

  const client = getR2Client();
  const command = new DeleteObjectCommand({
    Bucket: bucket,
    Key: key,
  });

  await client.send(command);

  return {
    success: true,
    provider: "CLOUDFLARE_R2",
    deletedKey: key,
  };
}

export async function getFileMetadataFromR2(key: string) {
  const bucket = env.R2_BUCKET;

  if (!isR2Configured() || !bucket) {
    return null;
  }

  try {
    const client = getR2Client();
    const command = new HeadObjectCommand({
      Bucket: bucket,
      Key: key,
    });

    const response = await client.send(command);
    return {
      contentType: response.ContentType,
      contentLength: response.ContentLength,
      lastModified: response.LastModified,
      metadata: response.Metadata,
    };
  } catch {
    return null;
  }
}

export function getR2StorageHealth() {
  const configured = isR2Configured();
  return {
    status: configured ? "ONLINE" : "UNCONFIGURED",
    provider: "Cloudflare R2 Object Storage",
    isConfigured: configured,
    bucketName: env.R2_BUCKET || "identityos-vault",
    publicDomain: env.R2_PUBLIC_URL || "r2.dev (Standard)",
    features: [
      "S3-Compatible API",
      "Zero Egress Fees",
      "AES-256 Object Encryption",
      "Presigned Upload & Download URLs",
    ],
  };
}
