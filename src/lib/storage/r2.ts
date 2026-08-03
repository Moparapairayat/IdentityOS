import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
  HeadObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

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

/**
 * Checks whether Cloudflare R2 environment variables are configured.
 */
export function isR2Configured(): boolean {
  const accountId = process.env.R2_ACCOUNT_ID;
  const accessKeyId = process.env.R2_ACCESS_KEY_ID;
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
  const bucket = process.env.R2_BUCKET;

  return Boolean(accountId && accessKeyId && secretAccessKey && bucket);
}

/**
 * Lazy instantiation of AWS S3 Client targeting Cloudflare R2 endpoint.
 */
function getR2Client(): S3Client {
  const accountId = process.env.R2_ACCOUNT_ID;
  const accessKeyId = process.env.R2_ACCESS_KEY_ID;
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;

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

/**
 * Resolves the public URL for an R2 storage key.
 */
export function getPublicFileUrlR2(key: string): string {
  const publicUrl = process.env.R2_PUBLIC_URL?.replace(/\/$/, "");
  const bucket = process.env.R2_BUCKET || "identityos-vault";

  if (publicUrl) {
    return `${publicUrl}/${key}`;
  }

  // Fallback to R2 standard dev bucket format
  return `https://${bucket}.r2.dev/${key}`;
}

/**
 * Uploads a file buffer directly to Cloudflare R2.
 */
export async function uploadFileToR2(options: R2UploadOptions) {
  const { key, fileBuffer, contentType, metadata } = options;
  const bucket = process.env.R2_BUCKET;

  if (!isR2Configured() || !bucket) {
    // Development fallback mock response if R2 credentials are not set in environment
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

/**
 * Generates a presigned URL for direct client-side upload to Cloudflare R2 (PUT).
 */
export async function getPresignedUploadUrlR2(options: PresignedUrlOptions) {
  const { key, contentType = "application/octet-stream", expiresInSeconds = 3600 } = options;
  const bucket = process.env.R2_BUCKET;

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

/**
 * Generates a presigned URL for secure document download from Cloudflare R2 (GET).
 */
export async function getPresignedDownloadUrlR2(options: PresignedUrlOptions) {
  const { key, expiresInSeconds = 3600 } = options;
  const bucket = process.env.R2_BUCKET;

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

/**
 * Deletes an object from Cloudflare R2.
 */
export async function deleteFileFromR2(key: string) {
  const bucket = process.env.R2_BUCKET;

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

/**
 * Retrieves metadata for an object in R2.
 */
export async function getFileMetadataFromR2(key: string) {
  const bucket = process.env.R2_BUCKET;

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

/**
 * Returns summary status of the Cloudflare R2 storage integration.
 */
export function getR2StorageHealth() {
  const configured = isR2Configured();
  return {
    status: configured ? "ONLINE" : "UNCONFIGURED",
    provider: "Cloudflare R2 Object Storage",
    isConfigured: configured,
    bucketName: process.env.R2_BUCKET || "identityos-vault",
    publicDomain: process.env.R2_PUBLIC_URL || "r2.dev (Standard)",
    features: [
      "S3-Compatible API",
      "Zero Egress Fees",
      "AES-256 Object Encryption",
      "Presigned Upload & Download URLs",
    ],
  };
}
