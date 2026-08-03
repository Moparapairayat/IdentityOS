import { z } from "zod";

export const systemApiKeySchema = z.object({
  name: z.string().min(1, "Key name is required"),
  expiresInDays: z.number().int().min(1).max(365).optional().default(90),
});

export type SystemApiKeyValues = z.infer<typeof systemApiKeySchema>;

export const systemWebhookSchema = z.object({
  name: z.string().min(1, "Webhook name is required"),
  targetUrl: z.string().url("Must be a valid URL"),
  events: z.array(z.string()).min(1, "At least one event trigger is required"),
  isActive: z.boolean().default(true),
});

export type SystemWebhookValues = z.infer<typeof systemWebhookSchema>;

export const systemAutomationRuleSchema = z.object({
  name: z.string().min(1, "Rule name is required"),
  triggerEvent: z.string().min(1, "Trigger event is required"),
  actionType: z.string().min(1, "Action type is required"),
  isActive: z.boolean().default(true),
});

export type SystemAutomationRuleValues = z.infer<typeof systemAutomationRuleSchema>;
