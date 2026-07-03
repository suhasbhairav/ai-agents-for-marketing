import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getCampaign } from "@/services/campaign-service";

export default async function CampaignReviewPage({ params }) {
  const { id } = await params;
  const campaign = await getCampaign(id);
  return (
    <>
      <PageHeader title={`Review: ${campaign.name}`} description="Confirm the affected records, exclusions, reversibility and approver before recording approval." />
      <Card>
        <CardHeader><CardTitle>Human Approval Confirmation</CardTitle></CardHeader>
        <CardContent className="grid gap-4 text-sm">
          <p><strong>What will happen:</strong> The campaign version will be marked approved inside MarketingOS AI.</p>
          <p><strong>Records affected:</strong> {campaign.audienceSize} audience members in the saved snapshot.</p>
          <p><strong>Exclusions applied:</strong> opt-outs, archived contacts, missing emails and workspace suppression lists.</p>
          <p><strong>HubSpot changes:</strong> none. Publishing is not enabled.</p>
          <p><strong>Reversible:</strong> approval event is immutable; a new draft version can be created for changes.</p>
          <div className="flex flex-wrap gap-2"><Button>Approve</Button><Button variant="secondary">Request changes</Button><Button variant="danger">Reject</Button></div>
        </CardContent>
      </Card>
    </>
  );
}
