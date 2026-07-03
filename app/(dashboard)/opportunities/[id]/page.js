import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getOpportunity } from "@/services/opportunity-service";

export default async function OpportunityDetailPage({ params }) {
  const { id } = await params;
  const opportunity = await getOpportunity(id);
  if (!opportunity) notFound();
  return (
    <>
      <PageHeader title={opportunity.title} description={opportunity.summary} actions={<Link href="/campaigns/new"><Button>Create campaign draft</Button></Link>} />
      <div className="grid gap-4 lg:grid-cols-[1fr_0.7fr]">
        <Card>
          <CardHeader><CardTitle>Evidence Before Recommendation</CardTitle></CardHeader>
          <CardContent className="grid gap-4">
            <Section title="Business problem" items={[opportunity.summary]} />
            <Section title="CRM evidence" items={opportunity.evidence} />
            <Section title="Recommended actions" items={opportunity.recommendedActions} />
            <Section title="Assumptions" items={opportunity.assumptions} />
            <Section title="Risks" items={opportunity.risks} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Scores and Audience</CardTitle></CardHeader>
          <CardContent className="grid gap-3 text-sm">
            <p><strong>Priority:</strong> {opportunity.priorityScore}</p>
            <p><strong>Confidence:</strong> {opportunity.confidenceScore}</p>
            <p><strong>Estimated audience:</strong> {opportunity.estimatedAudienceSize}</p>
            <p><strong>Expected impact:</strong> {opportunity.estimatedImpact.toLocaleString()} {opportunity.impactUnit}</p>
            <p><strong>Freshness:</strong> {new Date(opportunity.dataFreshness).toLocaleString()}</p>
            <p className="rounded-md bg-teal-50 p-3 text-teal-900">{opportunity.audienceDefinition}</p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

function Section({ title, items }) {
  return <section><h3 className="mb-2 font-semibold text-slate-950">{title}</h3><ul className="grid gap-2 text-sm text-slate-600">{items.map((item) => <li key={item} className="rounded-md border border-slate-200 p-3">{item}</li>)}</ul></section>;
}
