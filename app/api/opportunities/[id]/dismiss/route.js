import { opportunityAction } from "@/app/api/_handlers";

export function POST(request, context) {
  return opportunityAction(request, context, "dismiss");
}
