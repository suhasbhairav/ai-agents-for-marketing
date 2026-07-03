import { Agent } from "@openai/agents";
import { baseSafetyInstructions } from "@/lib/agents/shared/instructions";

export const campaignStrategyAgent = new Agent({
  name: "Campaign strategy agent",
  model: process.env.OPENAI_MODEL || "gpt-5-mini",
  instructions: `${baseSafetyInstructions}
Define objective, audience insight, value proposition, sequence, CTA, measurement plan, assumptions, and risks.`,
});
