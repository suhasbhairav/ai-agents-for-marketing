import { PageHeader } from "@/components/shared/PageHeader";
import { SimpleTable } from "@/components/shared/SimpleTable";
import { listDeals } from "@/services/crm-service";

export default async function DealsPage() {
  const deals = await listDeals();
  return <><PageHeader title="Deal and Pipeline Explorer" description="Open, won and lost deals with stage age and owner coverage." /><SimpleTable columns={[{ key: "name", label: "Deal" }, { key: "company", label: "Company" }, { key: "stage", label: "Stage" }, { key: "amount", label: "Amount" }, { key: "daysInStage", label: "Days in stage" }, { key: "status", label: "Status" }]} rows={deals} /></>;
}
