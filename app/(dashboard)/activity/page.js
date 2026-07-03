import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { listActivity } from "@/services/activity-service";

export default async function ActivityPage() {
  const events = await listActivity();
  return <><PageHeader title="Audit and Agent Activity" description="Important workspace actions, agent tool calls and approval events are recorded here." /><div className="grid gap-3">{events.map((event) => <Card key={event.id}><CardContent><p className="font-semibold text-slate-950">{event.action}</p><p className="text-sm text-slate-600">{event.actorType} · {event.entityType} · {new Date(event.createdAt).toLocaleString()}</p></CardContent></Card>)}</div></>;
}
