import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { brandProfile } from "@/lib/demo-data";

export default function BrandPage() {
  return (
    <>
      <PageHeader title="Brand Intelligence" description="Brand voice, claim restrictions, CTA guidance, disclaimers and sender identity used by campaign agents." />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card><CardHeader><CardTitle>Profile</CardTitle></CardHeader><CardContent className="grid gap-3 text-sm"><p>{brandProfile.companyDescription}</p><p><strong>Tone:</strong> {brandProfile.preferredTone}</p><p><strong>Required:</strong> {brandProfile.requiredPhrases.join(", ")}</p><p><strong>Avoid:</strong> {brandProfile.wordsToAvoid.join(", ")}</p></CardContent></Card>
        <Card><CardHeader><CardTitle>Test brand voice</CardTitle></CardHeader><CardContent className="grid gap-3"><textarea className="min-h-32 rounded-md border border-slate-200 p-3" defaultValue="This revolutionary hack guarantees instant revenue." /><p className="text-sm text-slate-600">Score preview: avoid unsupported claims and hype terms.</p></CardContent></Card>
      </div>
    </>
  );
}
