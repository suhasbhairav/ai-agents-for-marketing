import { Badge } from "@/components/ui/badge";

export function StatusBadge({ status }) {
  const tone = {
    approved: "teal",
    awaiting_review: "amber",
    changes_requested: "rose",
    draft: "blue",
    new: "blue",
  }[status] || "slate";
  return <Badge tone={tone}>{String(status).replaceAll("_", " ")}</Badge>;
}
