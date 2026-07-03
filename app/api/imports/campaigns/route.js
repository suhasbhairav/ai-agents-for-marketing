import { ok } from "@/lib/api-response";

export async function POST() {
  return ok({ previewRows: 0, validColumns: ["campaign_name", "channel", "send_date", "opens", "clicks"], imported: false });
}
