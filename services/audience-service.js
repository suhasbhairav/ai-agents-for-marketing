import { z } from "zod";
import { contacts } from "@/lib/demo-data";

export const audienceFilterSchema = z.object({
  name: z.string().min(2).default("Untitled audience"),
  lifecycle: z.string().optional(),
  industry: z.string().optional(),
  marketableOnly: z.boolean().default(true),
});

export async function previewAudience(input = {}) {
  const filters = audienceFilterSchema.partial().parse(input);
  let sample = contacts;
  if (filters.lifecycle) sample = sample.filter((contact) => contact.lifecycle === filters.lifecycle);
  if (filters.industry) sample = sample.filter((contact) => contact.industry === filters.industry);
  if (filters.marketableOnly !== false) sample = sample.filter((contact) => contact.marketable && contact.email);
  return {
    estimatedSize: sample.length * 42,
    mandatoryExclusions: ["Opted-out contacts", "Archived contacts", "Contacts without email", "Workspace suppression list"],
    sample,
    definition: {
      logic: "AND",
      filters,
      exclusions: [{ object: "contact", property: "hs_email_optout", operator: "equals", value: true }],
    },
  };
}

export async function listAudiences() {
  return [
    { id: "aud-001", name: "Stalled open deals", estimatedSize: 128, updatedAt: "2026-07-03T09:00:00.000Z", status: "ready" },
    { id: "aud-002", name: "Quiet customers", estimatedSize: 76, updatedAt: "2026-07-02T15:00:00.000Z", status: "ready" },
  ];
}
