import { z } from "zod";

export const vaultQuerySchema = z.object({
  search:        z.string().optional(),
  category:      z.string().optional(),
  securityLevel: z.string().optional(),
  status:        z.string().optional(),
  isArchived:    z.boolean().optional().default(false),
  sortBy:        z.enum(["newest","oldest","name","expiry","size"]).optional().default("newest"),
  page:          z.number().int().positive().optional().default(1),
  limit:         z.number().int().positive().max(100).optional().default(50),
});

export const vaultDocumentSchema = z.object({
  title:              z.string().min(1).max(255),
  description:        z.string().optional(),
  category:           z.string().optional().default("CUSTOM"),
  subcategory:        z.string().optional(),
  securityLevel:      z.string().optional().default("CONFIDENTIAL"),
  status:             z.string().optional().default("ACTIVE"),

  fileName:           z.string().min(1),
  fileType:           z.string().min(1),
  fileSize:           z.number().int().min(0),
  fileUrl:            z.string().url(),
  thumbnailUrl:       z.string().url().optional(),
  pageCount:          z.number().int().optional(),
  mimeType:           z.string().optional(),

  documentNumber:     z.string().optional(),
  issuer:             z.string().optional(),
  issuingCountry:     z.string().optional(),
  issuingAuthority:   z.string().optional(),
  language:           z.string().optional().default("English"),
  ownerName:          z.string().optional(),
  issueDate:          z.string().optional(),
  expiryDate:         z.string().optional(),
  hasExpiry:          z.boolean().optional().default(false),

  sha256Hash:         z.string().optional(),

  reminderEnabled:    z.boolean().optional().default(false),
  reminderDaysBefore: z.number().int().optional().default(30),

  isPasswordProtected: z.boolean().optional().default(false),
  password:           z.string().optional(),
  passwordHash:       z.string().optional(),
  allowDownload:      z.boolean().optional().default(true),
  allowPrint:         z.boolean().optional().default(false),
  watermarkText:      z.string().optional(),

  tags:               z.array(z.string()).optional().default([]),
  notes:              z.string().optional(),
  isFeatured:         z.boolean().optional().default(false),
  isPinned:           z.boolean().optional().default(false),
  visibility:         z.string().optional().default("PRIVATE"),
});

export const vaultDocumentUpdateSchema = vaultDocumentSchema.partial();

export type VaultQueryValues       = z.infer<typeof vaultQuerySchema>;
export type VaultDocumentValues    = z.infer<typeof vaultDocumentSchema>;
export type VaultDocumentUpdateValues = z.infer<typeof vaultDocumentUpdateSchema>;
