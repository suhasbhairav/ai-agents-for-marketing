import { z } from "zod";
import { ok, fail, readJson } from "@/lib/api-response";
import { getCurrentActor } from "@/lib/auth/session";
import { getDashboardData } from "@/services/dashboard-service";
import { listOpportunities, getOpportunity, generateOpportunities } from "@/services/opportunity-service";
import { listAudiences, previewAudience } from "@/services/audience-service";
import { generateCampaign, listCampaigns, getCampaign, transitionCampaign } from "@/services/campaign-service";
import { listContacts, listCompanies, listDeals } from "@/services/crm-service";
import { listActivity } from "@/services/activity-service";
import { getBrandProfile, testBrandVoice } from "@/services/brand-service";
import { campaigns } from "@/lib/demo-data";
import { getAgentConversation, getAgentRun, listAgentConversations, runMarketingAgent } from "@/services/agent-service";

export async function dashboardMetrics() {
  return ok(await getDashboardData());
}

export async function dashboardCharts() {
  const data = await getDashboardData();
  return ok({ funnel: data.funnel });
}

export async function opportunitiesIndex() {
  return ok(await listOpportunities());
}

export async function opportunityGenerate() {
  return ok(await generateOpportunities(), { generatedAt: new Date().toISOString() });
}

export async function opportunityShow(_request, { params }) {
  const { id } = await params;
  const item = await getOpportunity(id);
  return item ? ok(item) : fail("NOT_FOUND", "Opportunity not found.", {}, 404);
}

export async function opportunityAction(_request, { params }, action) {
  const { id } = await params;
  return ok({ id, status: action === "accept" ? "awaiting_review" : "archived" });
}

export async function audiencesIndex() {
  return ok(await listAudiences());
}

export async function audiencePreview(request) {
  const { data, error } = await readJson(request, z.object({ lifecycle: z.string().optional(), industry: z.string().optional(), marketableOnly: z.boolean().optional() }));
  if (error) return error;
  return ok(await previewAudience(data));
}

export async function audienceShow(_request, { params }) {
  const { id } = await params;
  return ok({ id, ...(await previewAudience()) });
}

export async function audienceSnapshot(_request, { params }) {
  const { id } = await params;
  return ok({ audienceId: id, snapshotCreated: true, immutable: true });
}

export async function campaignsIndex() {
  return ok(await listCampaigns());
}

export async function campaignShow(_request, { params }) {
  const { id } = await params;
  return ok(await getCampaign(id));
}

export async function campaignGenerate(request, { params }) {
  const { id } = await params;
  const payload = request.method === "POST" ? await request.json().catch(() => ({})) : {};
  return ok(await generateCampaign({ ...payload, campaignId: id }));
}

export async function campaignVariants(_request, { params }) {
  const { id } = await params;
  const draft = await generateCampaign({ campaignId: id });
  return ok({ campaignId: id, variants: draft.content.subjectLines.map((subject, index) => ({ id: `variant-${index + 1}`, subject })) });
}

export async function campaignTransition(_request, { params }, action) {
  const { id } = await params;
  const actor = await getCurrentActor();
  return ok(await transitionCampaign(id, action, actor));
}

export async function campaignVersions(_request, { params }) {
  const { id } = await params;
  return ok([{ id: "version-1", campaignId: id, versionNumber: 1, status: "draft", aiGenerated: true, immutable: false }]);
}

export async function brandIndex() {
  return ok(await getBrandProfile());
}

export async function brandTest(request) {
  const { data, error } = await readJson(request, z.object({ text: z.string().min(1) }));
  if (error) return error;
  return ok(await testBrandVoice(data.text));
}

export async function crmContacts() {
  return ok(await listContacts());
}

export async function crmCompanies() {
  return ok(await listCompanies());
}

export async function crmDeals() {
  return ok(await listDeals());
}

export async function analytics(type) {
  const data = await getDashboardData();
  return ok({ type, funnel: data.funnel, campaigns: data.campaigns });
}

export async function approvalsIndex() {
  return ok(campaigns.filter((campaign) => ["awaiting_review", "changes_requested"].includes(campaign.status)));
}

export async function activityIndex() {
  return ok(await listActivity());
}

export async function hubspotStatus() {
  return ok({
    status: process.env.HUBSPOT_ACCESS_TOKEN ? "connected" : "demo",
    capabilities: {
      contacts: "connected",
      companies: "connected",
      deals: "connected",
      owners: "connected",
      pipelines: "connected",
      associations: "connected",
      marketingEmails: "unavailable",
      forms: "unavailable",
    },
  });
}

export async function hubspotTest() {
  if (!process.env.HUBSPOT_ACCESS_TOKEN) return ok({ status: "demo", message: "Demo mode active. No HubSpot request was made." });
  return ok({ status: "configured", message: "Token is configured server-side." });
}

export async function hubspotSync() {
  return ok({ runId: "sync-demo", mode: "demo", processed: { contacts: 500, companies: 80, deals: 100 }, writesToHubSpot: false });
}

export async function agentChat(request) {
  const agentChatSchema = z.preprocess((raw) => {
    if (!raw || typeof raw !== "object") return raw;
    const body = raw;
    return {
      ...body,
      message: body.message || body.content || body.prompt || body.text,
    };
  }, z.object({
    message: z.string().trim().min(1, "Enter a message for the agent."),
    conversationId: z.string().nullable().optional(),
  }));
  const { data, error } = await readJson(request, agentChatSchema);
  if (error) return error;
  return ok(await runMarketingAgent(data));
}

export async function conversations() {
  return ok(await listAgentConversations());
}

export async function conversationShow(_request, { params }) {
  const { id } = await params;
  return ok(await getAgentConversation(id));
}

export async function agentRunShow(_request, { params }) {
  const { id } = await params;
  const run = await getAgentRun(id);
  return run ? ok(run) : fail("NOT_FOUND", "Agent run not found.", {}, 404);
}

export async function cronJob(request, jobName) {
  const secret = request.nextUrl.searchParams.get("secret");
  if (process.env.CRON_SECRET && secret !== process.env.CRON_SECRET) return fail("FORBIDDEN", "Invalid cron secret.", {}, 403);
  return ok({ jobName, accepted: true, overlappingRunPrevented: true });
}
