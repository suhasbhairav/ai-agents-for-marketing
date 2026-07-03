import Link from "next/link";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Card, CardContent } from "@/components/ui/card";
import { listOpportunities } from "@/services/opportunity-service";

export default async function OpportunitiesPage() {
  const opportunities = await listOpportunities();
  return (
    <>
      <PageHeader title="Prioritised Opportunity Feed" description="Deterministic detectors calculate candidate opportunities before the agent explains, ranks and drafts action." />
      <div className="grid gap-4">
        {opportunities.map((item) => (
          <Link key={item.id} href={`/opportunities/${item.id}`}>
            <Card className="hover:bg-slate-50">
              <CardContent className="grid gap-3 md:grid-cols-[1fr_auto]">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="font-semibold text-slate-950">{item.title}</h2>
                    <StatusBadge status={item.status} />
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{item.summary}</p>
                  <p className="mt-3 text-xs text-slate-500">Evidence: {item.evidence[0]}</p>
                </div>
                <div className="grid grid-cols-3 gap-3 text-center md:w-72">
                  <Metric label="Priority" value={item.priorityScore} />
                  <Metric label="Confidence" value={item.confidenceScore} />
                  <Metric label="Audience" value={item.estimatedAudienceSize} />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}

function Metric({ label, value }) {
  return <div className="rounded-md bg-slate-100 p-3"><p className="text-lg font-semibold text-slate-950">{value}</p><p className="text-xs text-slate-500">{label}</p></div>;
}
