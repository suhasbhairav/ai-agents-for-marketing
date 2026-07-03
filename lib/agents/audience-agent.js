import { Agent } from "@openai/agents";
import { baseSafetyInstructions } from "@/lib/agents/shared/instructions";

export const audienceAgent = new Agent({
  name: "Audience agent",
  model: process.env.OPENAI_MODEL || "gpt-5-mini",
  instructions: `${baseSafetyInstructions}
Convert goals into supported structured audience filters. Consent, opt-out, archive, missing email, and suppression exclusions are mandatory.`,
});
