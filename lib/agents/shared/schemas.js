import { z } from "zod";

export const audienceSchema = z.object({
  name: z.string(),
  description: z.string(),
  logic: z.enum(["AND", "OR"]),
  groups: z.array(z.object({ logic: z.enum(["AND", "OR"]), filters: z.array(z.record(z.any())) })),
  exclusions: z.array(z.record(z.any())),
  rationale: z.array(z.string()),
  estimatedSize: z.number(),
  limitations: z.array(z.string()),
});

export const campaignContentSchema = z.object({
  campaignName: z.string(),
  internalDescription: z.string(),
  channel: z.string(),
  subjectLines: z.array(z.string()),
  previewTexts: z.array(z.string()),
  headline: z.string().optional(),
  bodyHtml: z.string().optional(),
  bodyText: z.string(),
  ctaLabel: z.string(),
  ctaUrl: z.string().url(),
  followUps: z.array(z.record(z.any())).default([]),
  brandReview: z.record(z.any()).optional(),
  complianceReview: z.record(z.any()).optional(),
});
