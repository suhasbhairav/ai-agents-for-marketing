import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { previewAudience } from "@/services/audience-service";

export default async function AudienceDetailPage({ params }) {
  const { id } = await params;
  const preview = await previewAudience();
  return (
    <>
      <PageHeader title={`Audience ${id}`} description="Audience definition, locked exclusions and sample preview." />
      <Card><CardHeader><CardTitle>Sample contacts</CardTitle></CardHeader><CardContent><div className="overflow-x-auto"><table className="w-full text-left text-sm"><tbody>{preview.sample.map((contact) => <tr key={contact.id} className="border-t"><td className="py-3">{contact.name}</td><td>{contact.email || "No email"}</td><td>{contact.lifecycle}</td><td>{contact.industry}</td></tr>)}</tbody></table></div></CardContent></Card>
    </>
  );
}
