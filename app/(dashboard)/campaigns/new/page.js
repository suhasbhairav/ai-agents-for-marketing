import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { generateCampaign } from "@/services/campaign-service";

export default async function NewCampaignPage() {
  const draft = await generateCampaign();
  return (
    <>
      <PageHeader title="Guided Campaign Creation" description="Build a brief, generate strategy and content, then submit for human review." />
      <div className="grid gap-4 lg:grid-cols-[0.7fr_1fr]">
        <Card>
          <CardHeader><CardTitle>Brief</CardTitle></CardHeader>
          <CardContent className="grid gap-3">
            {["Campaign name", "Objective", "Audience", "Offer", "CTA"].map((field) => <label key={field} className="grid gap-2 text-sm font-medium text-slate-700">{field}<input className="rounded-md border border-slate-200 p-3" defaultValue={field === "Campaign name" ? draft.content.campaignName : ""} /></label>)}
            <Button>Generate draft</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Generated draft preview</CardTitle></CardHeader>
          <CardContent className="grid gap-4">
            <p><strong>Objective:</strong> {draft.strategy.objective}</p>
            <p><strong>CTA:</strong> {draft.content.ctaLabel}</p>
            <div className="rounded-md border border-slate-200 p-4 whitespace-pre-line text-sm">{draft.content.bodyText}</div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
