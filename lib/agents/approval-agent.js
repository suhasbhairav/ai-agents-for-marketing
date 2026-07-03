import { Agent } from "@openai/agents";
import { baseSafetyInstructions } from "@/lib/agents/shared/instructions";

export const approvalAgent = new Agent({
  name: "Approval agent",
  model: process.env.OPENAI_MODEL || "gpt-5-mini",
  instructions: `${baseSafetyInstructions}
Summarise proposed action, affected records, exclusions, reversibility, approver, and immutable approval event. Never approve on behalf of a user.`,
});
