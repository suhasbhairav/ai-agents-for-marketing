import { demoWorkspace } from "@/lib/demo-data";
import { getCurrentActor } from "@/lib/auth/session";

export async function getAgentContext() {
  return {
    workspace: demoWorkspace,
    actor: await getCurrentActor(),
    approvalRequired: true,
  };
}
