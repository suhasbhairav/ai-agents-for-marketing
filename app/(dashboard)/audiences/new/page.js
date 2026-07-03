import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { previewAudience } from "@/services/audience-service";

export default async function AudienceBuilderPage() {
  const preview = await previewAudience({ lifecycle: "lead" });
  return (
    <>
      <PageHeader title="Visual Audience Builder" description="Create nested AND/OR filters while required legal and technical exclusions remain locked." />
      <div className="grid gap-4 lg:grid-cols-[1fr_0.7fr]">
        <Card><CardHeader><CardTitle>Filters</CardTitle></CardHeader><CardContent className="grid gap-3"><label className="grid gap-2 text-sm font-medium">Lifecycle stage<select className="rounded-md border border-slate-200 p-3" defaultValue="lead"><option>lead</option><option>mql</option><option>sql</option><option>customer</option></select></label><label className="flex items-center gap-2 text-sm"><input type="checkbox" defaultChecked /> Enforce marketable contacts only</label><Button>Preview audience</Button></CardContent></Card>
        <Card><CardHeader><CardTitle>Live Estimate</CardTitle></CardHeader><CardContent><p className="text-3xl font-semibold text-teal-700">{preview.estimatedSize}</p><p className="mt-2 text-sm text-slate-600">Mandatory exclusions: {preview.mandatoryExclusions.join(", ")}</p></CardContent></Card>
      </div>
    </>
  );
}
