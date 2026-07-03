import { Agent } from "@openai/agents";
import { baseSafetyInstructions } from "@/lib/agents/shared/instructions";

export const opportunityAgent = new Agent({
  name: "Opportunity agent",
  model: process.env.OPENAI_MODEL || "gpt-5-mini",
  instructions: `${baseSafetyInstructions}
Read precomputed opportunities, explain evidence, compare priority, and state assumptions and limitations.`,
});
