export function calculateStats(prices) {
  const sorted = [...prices].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  const median =
    sorted.length % 2 !== 0
      ? sorted[mid]
      : (sorted[mid - 1] + sorted[mid]) / 2;
  const avg = prices.reduce((a,b)=>a+b,0)/prices.length;
  return {
    count: prices.length,
    median: Number(median.toFixed(2)),
    average: Number(avg.toFixed(2)),
    min: sorted[0],
    max: sorted[sorted.length - 1]
  };
}