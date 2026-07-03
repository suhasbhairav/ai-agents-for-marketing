import { detectOpportunities } from "@/lib/analytics/opportunity-detectors";

export async function listOpportunities(filters = {}) {
  const items = detectOpportunities();
  return filters.type ? items.filter((item) => item.type === filters.type) : items;
}

export async function getOpportunity(id) {
  return detectOpportunities().find((item) => item.id === id) || null;
}

export async function generateOpportunities() {
  return detectOpportunities();
}
