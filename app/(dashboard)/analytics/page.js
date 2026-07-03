import { PageHeader } from "@/components/shared/PageHeader";
import { DashboardCharts } from "@/components/dashboard/DashboardCharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getDashboardData } from "@/services/dashboard-service";

export default async function AnalyticsPage() {
  const data = await getDashboardData();
  return (
    <>
      <PageHeader title="Marketing and CRM Analytics" description="Funnel, pipeline, contact, campaign and opportunity analytics with explicit estimated/inferred labels." />
      <DashboardCharts funnel={data.funnel} />
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {["Actual: synced CRM stage counts", "Estimated: opportunity impact", "Inferred: campaign pattern suggestions"].map((item) => <Card key={item}><CardHeader><CardTitle>{item.split(":")[0]}</CardTitle></CardHeader><CardContent className="text-sm text-slate-600">{item}</CardContent></Card>)}
      </div>
    </>
  );
}
