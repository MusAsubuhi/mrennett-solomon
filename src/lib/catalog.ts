/**
 * Isomorphic product helpers (safe in server and client components).
 * No file-system access here.
 */
import { CURRENCY } from "./env";
import type { Product } from "./types";

export const PLACE_ORDER = ["shower", "hands", "laundry", "home"] as const;

/** A price is only shown when it exists AND the owner confirmed it. */
export function hasPrice(p: Product): p is Product & { price: number } {
  return p.priceConfirmed && typeof p.price === "number";
}

export function formatMoney(amount: number, currency: string = CURRENCY): string {
  try {
    return new Intl.NumberFormat("en-KE", {
      style: "currency",
      currency,
      maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
    }).format(amount);
  } catch {
    return `${currency} ${amount}`;
  }
}

export function priceLabel(p: Product): string {
  return hasPrice(p) ? formatMoney(p.price) : "Ask for price";
}

export function productTitle(p: Product): string {
  return `${p.name}, ${p.scentName}`;
}

/** Neutral description used for SEO / sharing when no copy has been supplied. No claims. */
export function fallbackDescription(p: Product): string {
  return `Solo's ${p.name} in ${p.scentName}, ${p.sizeLabel}.`;
}

/** Two other products: same mood first, then a different place. */
export function pairsWith(all: Product[], p: Product): Product[] {
  const others = all.filter((o) => o.id !== p.id);
  const score = (o: Product) =>
    (o.moods.some((m) => p.moods.includes(m)) ? 2 : 0) + (o.place !== p.place ? 1 : 0);
  return [...others].sort((a, b) => score(b) - score(a)).slice(0, 2);
}

/** The product as sold in one size: that size's label and price replace the defaults. */
export function variant(p: Product, label?: string): Product {
  const size = p.sizes?.find((s) => s.label === label);
  return size ? { ...p, sizeLabel: size.label, price: size.price, priceConfirmed: size.priceConfirmed } : p;
}

/** Cart key: the product id, plus the size when the product comes in several. */
export function lineKey(p: Product): string {
  return p.sizes?.length ? `${p.id}@${p.sizeLabel}` : p.id;
}

export function parseLineKey(key: string): { id: string; size?: string } {
  const [id, size] = key.split("@");
  return { id, size };
}

export function sizeRange(p: Product): string {
  return p.sizes && p.sizes.length > 1 ? `${p.sizes[0].label} to ${p.sizes[p.sizes.length - 1].label}` : p.sizeLabel;
}
