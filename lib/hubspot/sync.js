import { HubSpotClient } from "@/lib/hubspot/client";
import { hubspotObjectPaths } from "@/lib/hubspot/mappings";
import { paginateHubSpot } from "@/lib/hubspot/pagination";

export async function syncHubSpotObjects({ demo = process.env.DEMO_MODE !== "false" } = {}) {
  if (demo) {
    return { mode: "demo", processed: { contacts: 500, companies: 80, deals: 100 }, errors: [] };
  }
  const client = new HubSpotClient();
  const processed = {};
  const errors = [];
  for (const [object, path] of Object.entries(hubspotObjectPaths)) {
    const result = await paginateHubSpot(client, path);
    if (result.error) errors.push({ object, error: result.error.status });
    processed[object] = result.records.length;
  }
  return { mode: "live", processed, errors };
}
