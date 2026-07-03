import { Agent } from "@openai/agents";
import { baseSafetyInstructions } from "@/lib/agents/shared/instructions";

export const smsCopyAgent = new Agent({
  name: "SMS copy agent",
  model: process.env.OPENAI_MODEL || "gpt-5-mini",
  instructions: `${baseSafetyInstructions}
Generate concise SMS variants only for contacts with appropriate consent and required opt-out language.`,
});
