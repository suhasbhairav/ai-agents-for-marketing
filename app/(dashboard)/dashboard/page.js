import Link from "next/link";
import { DashboardCharts } from "@/components/dashboard/DashboardCharts";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getDashboardData } from "@/services/dashboard-service";

export default async function DashboardPage() {
  const data = await getDashboardData();
  return (
    <>
      <PageHeader title="Marketing Command Centre" description="CRM-grounded opportunity discovery, approval-safe campaign creation, and integration health in one workspace." actions={<Link href="/agent"><Button>Ask the agent</Button></Link>} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.kpis.map((kpi) => <KpiCard key={kpi.label} {...kpi} />)}
      </div>
      <div className="mt-6"><DashboardCharts funnel={data.funnel} /></div>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Top Recommended Opportunities</CardTitle></CardHeader>
          <CardContent className="grid gap-3">
            {data.opportunities.map((item) => (
              <Link key={item.id} href={`/opportunities/${item.id}`} className="rounded-md border border-slate-200 p-4 hover:bg-slate-50">
                <div className="flex items-center justify-between gap-4"><h3 className="font-semibold text-slate-950">{item.title}</h3><span className="text-sm font-semibold text-teal-700">{item.priorityScore}</span></div>
                <p className="mt-1 text-sm text-slate-600">{item.summary}</p>
              </Link>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Approval Queue</CardTitle></CardHeader>
          <CardContent className="grid gap-3">
            {data.campaigns.map((campaign) => (
              <Link key={campaign.id} href={`/campaigns/${campaign.id}/review`} className="flex items-center justify-between rounded-md border border-slate-200 p-3">
                <span className="text-sm font-medium text-slate-800">{campaign.name}</span>
                <StatusBadge status={campaign.status} />
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
