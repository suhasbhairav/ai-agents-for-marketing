import { Agent } from "@openai/agents";
import { opportunityAgent } from "@/lib/agents/opportunity-agent";
import { audienceAgent } from "@/lib/agents/audience-agent";
import { campaignStrategyAgent } from "@/lib/agents/campaign-strategy-agent";
import { emailCopyAgent } from "@/lib/agents/email-copy-agent";
import { complianceAgent } from "@/lib/agents/compliance-agent";
import { approvalAgent } from "@/lib/agents/approval-agent";
import { baseSafetyInstructions } from "@/lib/agents/shared/instructions";

export const orchestratorAgent = new Agent({
  name: "MarketingOS orchestrator",
  model: process.env.OPENAI_MODEL || "gpt-5-mini",
  instructions: `${baseSafetyInstructions}
Understand intent, route to specialist agents, assemble concise final responses, avoid asking for available data, and route write actions through approval.`,
  handoffs: [opportunityAgent, audienceAgent, campaignStrategyAgent, emailCopyAgent, complianceAgent, approvalAgent],
});
