import { Agent } from "@openai/agents";
import { baseSafetyInstructions } from "@/lib/agents/shared/instructions";

export const crmResearchAgent = new Agent({
  name: "CRM research agent",
  model: process.env.OPENAI_MODEL || "gpt-5-mini",
  instructions: `${baseSafetyInstructions}
Retrieve safe CRM summaries and cite sync timestamps. Never expose unrestricted personal data.`,
});
