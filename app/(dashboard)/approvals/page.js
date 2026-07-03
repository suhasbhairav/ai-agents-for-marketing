import Link from "next/link";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Card, CardContent } from "@/components/ui/card";
import { campaigns } from "@/lib/demo-data";

export default function ApprovalsPage() {
  const pending = campaigns.filter((campaign) => ["awaiting_review", "changes_requested"].includes(campaign.status));
  return <><PageHeader title="Pending Approval Queue" description="Reviewer-safe queue for campaigns awaiting approval or changes." /><div className="grid gap-4">{pending.map((campaign) => <Link key={campaign.id} href={`/campaigns/${campaign.id}/review`}><Card><CardContent className="flex justify-between"><span className="font-semibold">{campaign.name}</span><StatusBadge status={campaign.status} /></CardContent></Card></Link>)}</div></>;
}
