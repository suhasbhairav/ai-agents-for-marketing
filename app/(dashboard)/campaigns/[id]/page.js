import Link from "next/link";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { generateCampaign, getCampaign } from "@/services/campaign-service";

export default async function CampaignWorkspacePage({ params }) {
  const { id } = await params;
  const campaign = await getCampaign(id);
  const draft = await generateCampaign();
  return (
    <>
      <PageHeader title={campaign.name} description="Campaign workspace with brief, strategy, email, SMS, review and approval surfaces." actions={<Link href={`/campaigns/${id}/review`}><Button>Open review</Button></Link>} />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card><CardHeader><CardTitle>Strategy</CardTitle></CardHeader><CardContent className="grid gap-2 text-sm">{Object.entries(draft.strategy).map(([key, value]) => <p key={key}><strong>{key}:</strong> {Array.isArray(value) ? value.join(", ") : value}</p>)}</CardContent></Card>
        <Card><CardHeader><CardTitle>Email</CardTitle></CardHeader><CardContent className="grid gap-3 text-sm"><p><strong>Subjects:</strong> {draft.content.subjectLines.join(" / ")}</p><div className="whitespace-pre-line rounded-md border border-slate-200 p-4">{draft.content.bodyText}</div></CardContent></Card>
        <Card><CardHeader><CardTitle>Brand score</CardTitle></CardHeader><CardContent><p className="text-3xl font-semibold text-teal-700">{draft.brandReview.score}</p><ul className="mt-3 text-sm text-slate-600">{draft.brandReview.findings.map((item) => <li key={item}>{item}</li>)}</ul></CardContent></Card>
        <Card><CardHeader><CardTitle>Compliance findings</CardTitle></CardHeader><CardContent><p className="font-semibold text-amber-700">{draft.complianceReview.status}</p><ul className="mt-3 text-sm text-slate-600">{draft.complianceReview.findings.map((item) => <li key={item}>{item}</li>)}</ul></CardContent></Card>
      </div>
    </>
  );
}
