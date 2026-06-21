import { type Language } from "./i18n.ts";

const currencyFormatter = new Intl.NumberFormat("en-BD", {
  style: "currency",
  currency: "BDT",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export function formatBDT(amount: number): string {
  return currencyFormatter.format(amount);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat("en-BD").format(num);
}

export function formatDate(date: Date | string, lang?: Language): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString(lang === "bn" ? "bn-BD" : "en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
