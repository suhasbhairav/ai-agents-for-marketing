export function toolResult(name, data, startedAt = Date.now()) {
  return {
    tool: name,
    success: true,
    durationMs: Date.now() - startedAt,
    data,
  };
}
