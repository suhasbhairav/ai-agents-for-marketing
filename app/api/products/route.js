import { ok } from "@/lib/api-response";
import { brandProfile } from "@/lib/demo-data";

export function GET() {
  return ok(brandProfile.products.map((name, index) => ({ id: `product-${index + 1}`, name })));
}
