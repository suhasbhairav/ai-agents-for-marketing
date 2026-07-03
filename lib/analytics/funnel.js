export function calculateFunnel(contacts) {
  const stages = ["subscriber", "lead", "mql", "sql", "customer"];
  const counts = Object.fromEntries(stages.map((stage) => [stage, contacts.filter((contact) => contact.lifecycle === stage).length]));
  return stages.map((stage, index) => {
    const previous = index === 0 ? counts[stage] : counts[stages[index - 1]];
    const value = counts[stage];
    return {
      stage,
      value,
      conversion: previous ? Number(((value / previous) * 100).toFixed(1)) : null,
    };
  });
}
