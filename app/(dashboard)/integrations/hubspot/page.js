import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const capabilities = ["contacts", "companies", "deals", "owners", "pipelines", "associations", "lists", "marketing emails", "forms"];

export default function HubSpotPage() {
  return (
    <>
      <PageHeader title="HubSpot Configuration and Sync" description="Private app token support now; OAuth-ready service architecture for later." />
      <div className="grid gap-4 md:grid-cols-3">
        {capabilities.map((capability, index) => <Card key={capability}><CardHeader><CardTitle className="capitalize">{capability}</CardTitle></CardHeader><CardContent><Badge tone={index < 6 ? "teal" : "amber"}>{index < 6 ? "connected demo" : "optional capability"}</Badge></CardContent></Card>)}
      </div>
    </>
  );
}
