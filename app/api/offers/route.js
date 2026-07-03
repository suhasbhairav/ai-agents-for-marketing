import { ok } from "@/lib/api-response";

export function GET() {
  return ok([{ id: "offer-001", name: "Pipeline review", cta: "Book a 20-minute review" }]);
}
