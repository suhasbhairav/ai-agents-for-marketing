import Link from "next/link";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function IntegrationsPage() {
  return (
    <>
      <PageHeader title="Integrations" description="Configure server-side integrations. Tokens never leave the backend." actions={<Link href="/integrations/hubspot"><Button>Configure HubSpot</Button></Link>} />
      <Card><CardHeader><CardTitle>HubSpot CRM</CardTitle></CardHeader><CardContent className="text-sm text-slate-600">Status: Demo. Contacts, companies, deals, owners, pipelines and associations are supported. Optional marketing endpoints gracefully degrade when scopes are missing.</CardContent></Card>
    </>
  );
}
