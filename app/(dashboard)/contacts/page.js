import { PageHeader } from "@/components/shared/PageHeader";
import { SimpleTable } from "@/components/shared/SimpleTable";
import { listContacts } from "@/services/crm-service";

export default async function ContactsPage() {
  const contacts = await listContacts();
  return <><PageHeader title="Contact Explorer" description="Searchable CRM contact mirror. Demo mode shows synthetic records only." /><SimpleTable columns={[{ key: "name", label: "Name" }, { key: "email", label: "Email" }, { key: "company", label: "Company" }, { key: "lifecycle", label: "Lifecycle" }, { key: "marketable", label: "Marketable" }, { key: "owner", label: "Owner" }]} rows={contacts} /></>;
}
