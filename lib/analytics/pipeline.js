export function calculatePipeline(deals) {
  const openDeals = deals.filter((deal) => deal.status === "open");
  const wonDeals = deals.filter((deal) => deal.status === "won");
  return {
    openDeals: openDeals.length,
    openPipelineValue: openDeals.reduce((sum, deal) => sum + deal.amount, 0),
    wonRevenue: wonDeals.reduce((sum, deal) => sum + deal.amount, 0),
    averageDealSize: deals.length ? Math.round(deals.reduce((sum, deal) => sum + deal.amount, 0) / deals.length) : 0,
    stalledDeals: openDeals.filter((deal) => deal.daysInStage >= 30).length,
  };
}
