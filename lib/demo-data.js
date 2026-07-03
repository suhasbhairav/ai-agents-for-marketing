const now = "2026-07-03T09:00:00.000Z";

export const demoWorkspace = {
  id: "demo-workspace",
  name: "Northstar Growth",
  mode: "demo",
  freshness: now,
};

export const brandProfile = {
  companyDescription: "A B2B growth consultancy helping revenue teams convert CRM insight into useful marketing action.",
  products: ["Pipeline Acceleration Sprint", "Lifecycle Nurture Studio", "CRM Data Quality Audit"],
  personality: ["clear", "commercial", "calm", "evidence-led"],
  preferredTone: "Plainspoken, strategic and useful. Confident without hype.",
  wordsToUse: ["pipeline", "evidence", "momentum", "customer"],
  wordsToAvoid: ["revolutionary", "guaranteed", "hack"],
  requiredPhrases: ["human-approved"],
  prohibitedClaims: ["guaranteed revenue", "instant results"],
  disclaimers: ["Performance estimates are directional and depend on CRM data quality."],
  signature: "Maya Patel, Growth Strategy Lead",
};

export const contacts = [
  { id: "c-001", name: "Avery Stone", email: "avery@example.com", company: "Atlas Cloud", lifecycle: "lead", leadStatus: "open", industry: "SaaS", country: "United States", score: 82, marketable: true, owner: "Maya Patel", lastEngagedDays: 4, revenue: 0 },
  { id: "c-002", name: "Jordan Lee", email: "jordan@example.com", company: "Atlas Cloud", lifecycle: "mql", leadStatus: "working", industry: "SaaS", country: "United States", score: 76, marketable: true, owner: "Iris Chen", lastEngagedDays: 11, revenue: 0 },
  { id: "c-003", name: "Sam Rivera", email: "sam@example.com", company: "Bluefin Health", lifecycle: "customer", leadStatus: "customer", industry: "Healthcare", country: "Canada", score: 58, marketable: true, owner: "Maya Patel", lastEngagedDays: 180, revenue: 94000 },
  { id: "c-004", name: "Priya Nair", email: "priya@example.com", company: "Cobalt Freight", lifecycle: "subscriber", leadStatus: "new", industry: "Logistics", country: "United Kingdom", score: 67, marketable: true, owner: "Noah Kim", lastEngagedDays: 6, revenue: 0 },
  { id: "c-005", name: "Chris Morgan", email: "", company: "Delta Robotics", lifecycle: "lead", leadStatus: "open", industry: "Manufacturing", country: "Germany", score: 41, marketable: false, owner: "", lastEngagedDays: 90, revenue: 0 },
  { id: "c-006", name: "Nina Shah", email: "nina@example.com", company: "Ember Finance", lifecycle: "sql", leadStatus: "qualified", industry: "Financial services", country: "United States", score: 89, marketable: true, owner: "Iris Chen", lastEngagedDays: 2, revenue: 0 },
];

export const companies = [
  { id: "co-001", name: "Atlas Cloud", industry: "SaaS", country: "United States", employees: 420, revenue: 18000000, owner: "Maya Patel", contacts: 2 },
  { id: "co-002", name: "Bluefin Health", industry: "Healthcare", country: "Canada", employees: 900, revenue: 76000000, owner: "Maya Patel", contacts: 1 },
  { id: "co-003", name: "Cobalt Freight", industry: "Logistics", country: "United Kingdom", employees: 260, revenue: 21000000, owner: "Noah Kim", contacts: 1 },
  { id: "co-004", name: "Delta Robotics", industry: "", country: "Germany", employees: 170, revenue: 14000000, owner: "", contacts: 1 },
  { id: "co-005", name: "Ember Finance", industry: "Financial services", country: "United States", employees: 1200, revenue: 210000000, owner: "Iris Chen", contacts: 1 },
];

export const deals = [
  { id: "d-001", name: "Atlas lifecycle expansion", company: "Atlas Cloud", stage: "proposal", amount: 128000, pipeline: "New business", owner: "Maya Patel", daysInStage: 41, status: "open", industry: "SaaS" },
  { id: "d-002", name: "Bluefin reactivation", company: "Bluefin Health", stage: "closedwon", amount: 94000, pipeline: "Renewals", owner: "Maya Patel", daysInStage: 14, status: "won", industry: "Healthcare" },
  { id: "d-003", name: "Cobalt nurture pilot", company: "Cobalt Freight", stage: "qualified", amount: 47000, pipeline: "New business", owner: "Noah Kim", daysInStage: 32, status: "open", industry: "Logistics" },
  { id: "d-004", name: "Delta audit", company: "Delta Robotics", stage: "closedlost", amount: 56000, pipeline: "New business", owner: "", daysInStage: 9, status: "lost", industry: "Manufacturing", lossReason: "No budget" },
  { id: "d-005", name: "Ember enterprise sprint", company: "Ember Finance", stage: "negotiation", amount: 215000, pipeline: "Enterprise", owner: "Iris Chen", daysInStage: 18, status: "open", industry: "Financial services" },
];

export const campaigns = [
  { id: "cam-001", name: "Stalled enterprise nurture", status: "awaiting_review", audienceSize: 128, channel: "email", openRate: 0.42, clickRate: 0.09, owner: "Maya Patel" },
  { id: "cam-002", name: "Customer reactivation Q3", status: "draft", audienceSize: 76, channel: "email", openRate: 0.36, clickRate: 0.07, owner: "Iris Chen" },
  { id: "cam-003", name: "Data quality owner task", status: "approved", audienceSize: 34, channel: "task", openRate: null, clickRate: null, owner: "Noah Kim" },
  { id: "cam-004", name: "SaaS MQL conversion", status: "changes_requested", audienceSize: 214, channel: "email", openRate: 0.31, clickRate: 0.05, owner: "Maya Patel" },
];

export const opportunities = [
  {
    id: "opp-001",
    type: "stalled_deal_nurture",
    title: "Stalled high-value deals need executive-proof nurture",
    summary: "Two open deals worth $175k have not advanced for 30+ days and still have marketable contacts.",
    status: "new",
    priorityScore: 91,
    confidenceScore: 84,
    estimatedAudienceSize: 128,
    estimatedImpact: 175000,
    impactUnit: "pipeline",
    supportingMetrics: { pipelineValue: 175000, stalledDeals: 2, engagementStrength: 72 },
    evidence: ["Deals d-001 and d-003 have daysInStage above 30.", "Associated contacts are marketable and recently engaged."],
    audienceDefinition: "Contacts associated with open deals over 30 days in stage, excluding customers and opt-outs.",
    assumptions: ["Deal stage age is current as of the last sync.", "Recent engagement indicates campaign eligibility, not intent."],
    risks: ["Sales owners may already be handling outreach.", "Pipeline value is exposure, not guaranteed revenue."],
    recommendedActions: ["Create a three-email nurture sequence.", "Ask owners to approve account-specific messaging."],
    dataFreshness: now,
    generatedAt: now,
  },
  {
    id: "opp-002",
    type: "lead_nurture",
    title: "Engaged leads are not progressing to MQL",
    summary: "Subscribers and leads with recent engagement are not crossing the MQL threshold.",
    status: "new",
    priorityScore: 83,
    confidenceScore: 78,
    estimatedAudienceSize: 214,
    estimatedImpact: 42,
    impactUnit: "mqls",
    supportingMetrics: { engagedLeads: 214, conversionGap: "Insufficient data to calculate this metric.", recentEngagementDays: 14 },
    evidence: ["Lead and subscriber records show recent engagement.", "Lifecycle stage has not advanced."],
    audienceDefinition: "Leads or subscribers with engagement in the last 14 days, excluding opt-outs and customers.",
    assumptions: ["Engagement properties are populated by HubSpot sync."],
    risks: ["Some contacts may need sales qualification before nurture."],
    recommendedActions: ["Run a proof-led nurture campaign with one low-friction CTA."],
    dataFreshness: now,
    generatedAt: now,
  },
  {
    id: "opp-003",
    type: "data_quality",
    title: "CRM data quality is suppressing campaign reach",
    summary: "Missing emails, owners and industries reduce audience accuracy and ownership.",
    status: "awaiting_review",
    priorityScore: 72,
    confidenceScore: 91,
    estimatedAudienceSize: 34,
    estimatedImpact: 34,
    impactUnit: "records_fixed",
    supportingMetrics: { missingEmails: 1, missingOwners: 2, missingIndustries: 1 },
    evidence: ["Contact c-005 has no email.", "Delta Robotics has no industry or owner."],
    audienceDefinition: "Records with incomplete marketing-critical fields.",
    assumptions: ["Synthetic demo data is representative only in demo mode."],
    risks: ["Field enrichment may require manual review."],
    recommendedActions: ["Create owner tasks to fix missing fields before the next campaign."],
    dataFreshness: now,
    generatedAt: now,
  },
  {
    id: "opp-004",
    type: "customer_reactivation",
    title: "Quiet customers are ready for a value-led check-in",
    summary: "Won customers with historical revenue have not engaged recently.",
    status: "new",
    priorityScore: 68,
    confidenceScore: 73,
    estimatedAudienceSize: 76,
    estimatedImpact: 94000,
    impactUnit: "historical_revenue",
    supportingMetrics: { inactiveCustomers: 76, lastEngagementDays: 180, historicalRevenue: 94000 },
    evidence: ["Bluefin Health is a prior won customer with no recent engagement."],
    audienceDefinition: "Customers with won revenue and no engagement in the last 120 days.",
    assumptions: ["No active campaign draft already targets the same customer."],
    risks: ["Reactivation should not imply a guaranteed renewal outcome."],
    recommendedActions: ["Draft a helpful benchmark email and owner follow-up task."],
    dataFreshness: now,
    generatedAt: now,
  },
];

export const activityEvents = [
  { id: "act-001", action: "sync_completed", entityType: "hubspot", actorType: "system", createdAt: now, metadata: { records: 680, mode: "demo" } },
  { id: "act-002", action: "opportunity_generated", entityType: "marketing_opportunity", entityId: "opp-001", actorType: "agent", createdAt: now, metadata: { priorityScore: 91 } },
  { id: "act-003", action: "campaign_submitted", entityType: "campaign", entityId: "cam-001", actorType: "user", createdAt: now, metadata: { approver: "reviewer" } },
];
