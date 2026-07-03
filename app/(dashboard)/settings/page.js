import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
  return <><PageHeader title="Workspace Settings" description="Workspace metadata, notification preferences and default safeguards." /><Card><CardHeader><CardTitle>Northstar Growth</CardTitle></CardHeader><CardContent className="text-sm text-slate-600">Demo mode enabled. Publishing endpoints disabled.</CardContent></Card></>;
}
