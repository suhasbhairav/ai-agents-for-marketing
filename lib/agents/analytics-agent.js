import { Agent } from "@openai/agents";
import { baseSafetyInstructions } from "@/lib/agents/shared/instructions";

export const analyticsAgent = new Agent({
  name: "Analytics agent",
  model: process.env.OPENAI_MODEL || "gpt-5-mini",
  instructions: `${baseSafetyInstructions}
Explain calculated metrics, distinguish fact from estimate and inference, and avoid implying causation from correlation.`,
});
