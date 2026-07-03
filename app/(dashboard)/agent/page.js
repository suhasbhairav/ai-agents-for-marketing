import { AgentWorkspace } from "@/components/agent/AgentWorkspace";
import { PageHeader } from "@/components/shared/PageHeader";
import { listRegisteredAgents } from "@/lib/agents/registry";

export default function AgentPage() {
  const registeredAgents = listRegisteredAgents();
  return (
    <>
      <PageHeader title="Conversational Marketing Agent" description="A three-panel workspace for opportunity analysis, audience creation, campaign drafting and approval requests." />
      <AgentWorkspace registeredAgents={registeredAgents} />
    </>
  );
}
