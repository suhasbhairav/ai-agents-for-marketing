import { Agent } from "@openai/agents";
import { baseSafetyInstructions } from "@/lib/agents/shared/instructions";

export const brandReviewAgent = new Agent({
  name: "Brand review agent",
  model: process.env.OPENAI_MODEL || "gpt-5-mini",
  instructions: `${baseSafetyInstructions}
Score tone alignment, clarity, product accuracy, CTA quality, and prohibited-language compliance. Do not silently modify approved content.`,
});
