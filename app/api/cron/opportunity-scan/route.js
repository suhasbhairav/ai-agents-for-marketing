import { cronJob } from "@/app/api/_handlers";

export function GET(request) {
  return cronJob(request, "opportunity-scan");
}
