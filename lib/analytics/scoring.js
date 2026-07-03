export function scoreOpportunity({ reach = 0, impact = 0, confidence = 0, urgency = 0, effort = 50 }) {
  const normalizedEffort = 100 - effort;
  return Math.round(reach * 0.18 + impact * 0.28 + confidence * 0.22 + urgency * 0.2 + normalizedEffort * 0.12);
}

export function scoreComponents(opportunity) {
  const reach = Math.min(100, Math.round((opportunity.estimatedAudienceSize || 0) / 3));
  const impact = opportunity.impactUnit === "pipeline" ? 92 : Math.min(100, Number(opportunity.estimatedImpact) || 50);
  const confidence = opportunity.confidenceScore;
  const urgency = opportunity.type?.includes("stalled") ? 88 : 64;
  const effort = opportunity.type === "data_quality" ? 35 : 48;
  return {
    reach,
    impact,
    confidence,
    urgency,
    effort,
    priority: scoreOpportunity({ reach, impact, confidence, urgency, effort }),
  };
}
