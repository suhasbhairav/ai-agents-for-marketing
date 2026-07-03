import { PageHeader } from "@/components/shared/PageHeader";
import { SimpleTable } from "@/components/shared/SimpleTable";
import { listCompanies } from "@/services/crm-service";

export default async function CompaniesPage() {
  const companies = await listCompanies();
  return <><PageHeader title="Company Explorer" description="Company records synchronised from HubSpot or loaded from demo seed data." /><SimpleTable columns={[{ key: "name", label: "Company" }, { key: "industry", label: "Industry" }, { key: "country", label: "Country" }, { key: "employees", label: "Employees" }, { key: "revenue", label: "Revenue" }, { key: "owner", label: "Owner" }]} rows={companies} /></>;
}
