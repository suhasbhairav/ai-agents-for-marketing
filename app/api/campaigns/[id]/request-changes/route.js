import { campaignTransition } from "@/app/api/_handlers";

export function POST(request, context) {
  return campaignTransition(request, context, "request_changes");
}
