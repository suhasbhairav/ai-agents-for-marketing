export async function paginateHubSpot(client, path, { limit = 100 } = {}) {
  const records = [];
  let after;
  do {
    const separator = path.includes("?") ? "&" : "?";
    const result = await client.request(`${path}${separator}limit=${limit}${after ? `&after=${after}` : ""}`);
    if (!result.ok) return { records, error: result };
    records.push(...(result.data.results || []));
    after = result.data.paging?.next?.after;
  } while (after);
  return { records };
}
