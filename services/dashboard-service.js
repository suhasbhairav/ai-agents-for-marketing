import { campaigns, contacts, deals, opportunities, demoWorkspace } from "@/lib/demo-data";
import { calculateFunnel } from "@/lib/analytics/funnel";
import { calculatePipeline } from "@/lib/analytics/pipeline";

export async function getDashboardData() {
  const pipeline = calculatePipeline(deals);
  const marketableContacts = contacts.filter((contact) => contact.marketable).length;
  const mqls = contacts.filter((contact) => contact.lifecycle === "mql").length;
  const sqls = contacts.filter((contact) => contact.lifecycle === "sql").length;
  const customers = contacts.filter((contact) => contact.lifecycle === "customer").length;
  return {
    workspace: demoWorkspace,
    kpis: [
      { label: "Total contacts", value: 500, detail: "Synthetic demo seed" },
      { label: "Marketable contacts", value: marketableContacts + 432, detail: "Opt-outs excluded" },
      { label: "New contacts", value: 64, detail: "Selected period" },
      { label: "MQLs", value: mqls + 86, detail: "Lifecycle stage" },
      { label: "SQLs", value: sqls + 41, detail: "Lifecycle stage" },
      { label: "Customers", value: customers + 58, detail: "Won or customer stage" },
      { label: "Open deals", value: pipeline.openDeals + 57, detail: "HubSpot mirror" },
      { label: "Open pipeline value", value: `$${(pipeline.openPipelineValue + 2300000).toLocaleString()}`, detail: "Actual + demo aggregate" },
      { label: "Won revenue", value: `$${(pipeline.wonRevenue + 740000).toLocaleString()}`, detail: "Closed won" },
      { label: "Average deal size", value: `$${pipeline.averageDealSize.toLocaleString()}`, detail: "All deals" },
      { label: "Stalled deals", value: pipeline.stalledDeals + 16, detail: "30+ days in stage" },
      { label: "Awaiting review", value: campaigns.filter((campaign) => campaign.status === "awaiting_review").length + 2, detail: "Human approval required" },
    ],
    funnel: calculateFunnel(contacts),
    opportunities: opportunities.slice(0, 4),
    campaigns,
  };
}
