import { Agent } from "@openai/agents";
import { baseSafetyInstructions } from "@/lib/agents/shared/instructions";

export const emailCopyAgent = new Agent({
  name: "Email copy agent",
  model: process.env.OPENAI_MODEL || "gpt-5-mini",
  instructions: `${baseSafetyInstructions}
Generate subject lines, preview text, body copy, CTA, plain text, and optional follow-ups in the saved brand voice. Avoid unsupported claims.`,
});
