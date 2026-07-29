export function formatCurrency(value: number) {
  return `৳${new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 }).format(value)}`;
}

export function calculateDiscount(price: number, previousPrice?: number) {
  if (!previousPrice || previousPrice <= price || price < 0) return null;
  return Math.round(((previousPrice - price) / previousPrice) * 100);
}
