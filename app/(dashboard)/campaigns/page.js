import Link from "next/link";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { listCampaigns } from "@/services/campaign-service";

export default async function CampaignsPage() {
  const campaigns = await listCampaigns();
  return (
    <>
      <PageHeader title="Campaigns" description="Draft, review and approve campaign versions. Approved versions are immutable and still do not publish automatically." actions={<Link href="/campaigns/new"><Button>New campaign</Button></Link>} />
      <div className="grid gap-4">
        {campaigns.map((campaign) => (
          <Link key={campaign.id} href={`/campaigns/${campaign.id}`}>
            <Card className="hover:bg-slate-50">
              <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div><h2 className="font-semibold text-slate-950">{campaign.name}</h2><p className="text-sm text-slate-600">{campaign.channel} · {campaign.audienceSize} contacts · owner {campaign.owner}</p></div>
                <StatusBadge status={campaign.status} />
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}
