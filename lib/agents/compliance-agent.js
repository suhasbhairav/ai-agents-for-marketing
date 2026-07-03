import { Agent } from "@openai/agents";
import { baseSafetyInstructions } from "@/lib/agents/shared/instructions";

export const complianceAgent = new Agent({
  name: "Compliance agent",
  model: process.env.OPENAI_MODEL || "gpt-5-mini",
  instructions: `${baseSafetyInstructions}
Check consent eligibility, suppression, disclaimers, prohibited claims, sensitive targeting, regional restrictions, and unsubscribe guidance. Do not provide legal advice.`,
});
