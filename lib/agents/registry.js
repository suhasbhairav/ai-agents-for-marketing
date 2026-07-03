import { analyticsAgent } from "@/lib/agents/analytics-agent";
import { approvalAgent } from "@/lib/agents/approval-agent";
import { audienceAgent } from "@/lib/agents/audience-agent";
import { brandReviewAgent } from "@/lib/agents/brand-review-agent";
import { campaignStrategyAgent } from "@/lib/agents/campaign-strategy-agent";
import { complianceAgent } from "@/lib/agents/compliance-agent";
import { crmResearchAgent } from "@/lib/agents/crm-research-agent";
import { emailCopyAgent } from "@/lib/agents/email-copy-agent";
import { opportunityAgent } from "@/lib/agents/opportunity-agent";
import { orchestratorAgent } from "@/lib/agents/orchestrator-agent";

export const agentRegistry = {
  orchestrator: {
    id: "orchestrator",
    label: "MarketingOS orchestrator",
    purpose: "Understands intent, creates a task plan, routes specialist agents and assembles the final answer.",
    agent: orchestratorAgent,
  },
  opportunity: {
    id: "opportunity",
    label: "Opportunity agent",
    purpose: "Explains ranked CRM opportunities with evidence, risks and assumptions.",
    agent: opportunityAgent,
  },
  crmResearch: {
    id: "crmResearch",
    label: "CRM research agent",
    purpose: "Retrieves safe contact, company, deal and pipeline summaries.",
    agent: crmResearchAgent,
  },
  audience: {
    id: "audience",
    label: "Audience agent",
    purpose: "Creates structured audience definitions and locked exclusions.",
    agent: audienceAgent,
  },
  campaignStrategy: {
    id: "campaignStrategy",
    label: "Campaign strategy agent",
    purpose: "Defines campaign objective, angle, CTA, sequence and measurement plan.",
    agent: campaignStrategyAgent,
  },
  emailCopy: {
    id: "emailCopy",
    label: "Email copy agent",
    purpose: "Drafts subject lines, preview text, body copy, CTA and plain text.",
    agent: emailCopyAgent,
  },
  brandReview: {
    id: "brandReview",
    label: "Brand review agent",
    purpose: "Scores brand alignment and flags prohibited language.",
    agent: brandReviewAgent,
  },
  compliance: {
    id: "compliance",
    label: "Compliance agent",
    purpose: "Checks consent, suppression, disclaimers, sensitive targeting and unsubscribe guidance.",
    agent: complianceAgent,
  },
  analytics: {
    id: "analytics",
    label: "Analytics agent",
    purpose: "Explains metrics and separates fact, estimate and inference.",
    agent: analyticsAgent,
  },
  approval: {
    id: "approval",
    label: "Approval agent",
    purpose: "Summarises human approval requirements and records approval-safe events.",
    agent: approvalAgent,
  },
};

export function listRegisteredAgents() {
  return Object.values(agentRegistry).map(({ agent, ...metadata }) => ({
    ...metadata,
    sdkName: agent.name,
  }));
}
