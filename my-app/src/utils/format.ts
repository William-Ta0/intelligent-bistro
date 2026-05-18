export function formatPrice(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function pluralize(n: number, singular: string, plural?: string): string {
  return n === 1 ? singular : plural ?? `${singular}s`;
}
