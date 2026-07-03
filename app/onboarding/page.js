import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { brandProfile } from "@/lib/demo-data";

export default function OnboardingPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <PageHeader title="Set Up Your Marketing Workspace" description="Define the brand, products, compliance guidance and default sender identity before the agent drafts anything customer-facing." />
      <Card>
        <CardHeader><CardTitle>Brand starter profile</CardTitle></CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-medium text-slate-700 md:col-span-2">Company description<textarea className="min-h-28 rounded-md border border-slate-200 p-3" defaultValue={brandProfile.companyDescription} /></label>
          <label className="grid gap-2 text-sm font-medium text-slate-700">Preferred tone<input className="rounded-md border border-slate-200 p-3" defaultValue={brandProfile.preferredTone} /></label>
          <label className="grid gap-2 text-sm font-medium text-slate-700">Email signature<input className="rounded-md border border-slate-200 p-3" defaultValue={brandProfile.signature} /></label>
          <Button className="md:col-span-2">Save and open dashboard</Button>
        </CardContent>
      </Card>
    </main>
  );
}
