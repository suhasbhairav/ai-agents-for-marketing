import Link from "next/link";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { listAudiences } from "@/services/audience-service";

export default async function AudiencesPage() {
  const audiences = await listAudiences();
  return (
    <>
      <PageHeader title="Saved Audiences" description="Reusable audience definitions with mandatory consent and suppression exclusions." actions={<Link href="/audiences/new"><Button>New audience</Button></Link>} />
      <div className="grid gap-4">{audiences.map((audience) => <Link key={audience.id} href={`/audiences/${audience.id}`}><Card className="hover:bg-slate-50"><CardContent className="flex justify-between"><div><h2 className="font-semibold">{audience.name}</h2><p className="text-sm text-slate-600">{audience.estimatedSize} estimated contacts</p></div><span className="text-sm text-slate-500">{audience.status}</span></CardContent></Card></Link>)}</div>
    </>
  );
}
