import { EUR_TO_RSD_RATE, type Currency } from "@/lib/currency";

export function formatPrice(
  amountRSD: number,
  currency: Currency = "RSD",
  locale: string = "sr-RS",
): string {
  if (currency === "EUR") {
    const eur = amountRSD / EUR_TO_RSD_RATE;
    return new Intl.NumberFormat(locale === "en" ? "en-IE" : "de-DE", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 2,
    }).format(eur);
  }

  const formatted = new Intl.NumberFormat("sr-RS", {
    style: "decimal",
    maximumFractionDigits: 0,
  }).format(amountRSD);
  return `${formatted} RSD`;
}

export function discountPercent(
  price: number,
  compareAt?: number,
): number | null {
  if (!compareAt || compareAt <= price) return null;
  return Math.round(((compareAt - price) / compareAt) * 100);
}
