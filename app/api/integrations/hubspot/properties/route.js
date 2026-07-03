import { ok } from "@/lib/api-response";

export function GET() {
  return ok({ contact: ["email", "lifecyclestage", "hs_email_optout"], company: ["industry", "country"], deal: ["dealstage", "amount"] });
}
