import { opportunities } from "@/lib/demo-data";
import { scoreComponents } from "@/lib/analytics/scoring";

export function detectOpportunities() {
  return opportunities.map((opportunity) => ({
    ...opportunity,
    scores: scoreComponents(opportunity),
  })).sort((a, b) => b.priorityScore - a.priorityScore);
}
