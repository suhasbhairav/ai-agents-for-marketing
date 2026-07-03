export function traceAgentRun(agentName, input) {
  return {
    id: `${agentName}-${Date.now()}`,
    agentName,
    inputPreview: String(input).slice(0, 120),
    startedAt: new Date().toISOString(),
  };
}
