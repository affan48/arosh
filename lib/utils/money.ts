export function formatPKR(amount: string | number): string {
  const num = typeof amount === "string" ? parseFloat(amount) : amount
  if (isNaN(num)) return "Rs. 0"
  return `Rs. ${num.toLocaleString("en-US", { maximumFractionDigits: 0 })}`
}

export function calculateDiscountPercent(
  price: string,
  compareAtPrice: string | null | undefined
): number | null {
  if (!compareAtPrice) return null
  const p = parseFloat(price)
  const c = parseFloat(compareAtPrice)
  if (isNaN(p) || isNaN(c) || c <= p) return null
  return Math.round(((c - p) / c) * 100)
}
