import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { brandProfile } from "@/lib/demo-data";

export default function KnowledgePage() {
  return <><PageHeader title="Products, Offers and Knowledge" description="Untrusted reference content for products, offers, proof points, FAQs, objections and disclaimers." /><div className="grid gap-4 md:grid-cols-3">{brandProfile.products.map((product) => <Card key={product}><CardHeader><CardTitle>{product}</CardTitle></CardHeader><CardContent className="text-sm text-slate-600">Stored as product knowledge and cited during campaign generation.</CardContent></Card>)}</div></>;
}
