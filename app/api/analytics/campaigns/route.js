import { analytics } from "@/app/api/_handlers";

export function GET() {
  return analytics("campaigns");
}
