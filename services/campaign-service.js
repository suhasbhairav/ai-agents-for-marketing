import { campaigns, brandProfile } from "@/lib/demo-data";

export async function listCampaigns() {
  return campaigns;
}

export async function getCampaign(id) {
  return campaigns.find((campaign) => campaign.id === id) || campaigns[0];
}

export async function generateCampaign({ opportunityId = "opp-001", audienceId = "aud-001" } = {}) {
  return {
    id: "cam-generated",
    opportunityId,
    audienceId,
    status: "draft",
    strategy: {
      objective: "Move stalled opportunities back into active conversation.",
      angle: "Show a practical path to pipeline momentum without overclaiming.",
      primaryCTA: "Book a 20-minute pipeline review",
      successMetrics: ["Reply rate", "Meetings booked", "Stage progression"],
    },
    content: {
      campaignName: "Pipeline Momentum Check-in",
      subjectLines: ["A practical next step for your pipeline", "Worth revisiting this quarter?", "A clearer path for stalled opportunities"],
      previewTexts: ["A short, evidence-led note for teams reviewing revenue priorities."],
      bodyText: `Hi there,\n\nYour team has shown signals that pipeline acceleration is timely. We can help review stalled opportunities, clarify next steps, and turn CRM insight into human-approved outreach.\n\nWould it be useful to compare what is stuck now against the segments that are still engaging?\n\n${brandProfile.signature}`,
      ctaLabel: "Book a pipeline review",
      ctaUrl: "https://example.com/review",
    },
    brandReview: { score: 91, findings: ["Tone is clear and evidence-led.", "No prohibited claims detected."] },
    complianceReview: { status: "warning", findings: ["Confirm consent before sending.", "Include unsubscribe language in production email footer."] },
  };
}

export async function transitionCampaign(id, action, actor) {
  const allowed = {
    submit: "awaiting_review",
    approve: "approved",
    reject: "rejected",
    request_changes: "changes_requested",
  };
  return {
    id,
    status: allowed[action],
    approvedBy: action === "approve" ? actor.name : null,
    immutable: action === "approve",
    confirmation: "No HubSpot data will be changed. This action records a human approval event only.",
  };
}
