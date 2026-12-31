import type { CategoryId, ColorId, Product } from "@/data/modena";

export type SortId = "curated" | "newest" | "name";
export type Filters = { cat?: CategoryId; color?: ColorId; size?: string; sort?: SortId };

export const sortLabels: Record<SortId, string> = {
  curated: "پیشنهاد مدنا",
  newest: "تازه‌ترین",
  name: "الفبایی",
};

export function filterProducts(list: Product[], f: Filters): Product[] {
  const out = list.filter(
    (p) =>
      (!f.cat || p.category === f.cat) &&
      (!f.color || p.colors.includes(f.color)) &&
      (!f.size || p.sizes.includes(f.size)),
  );
  const sort = f.sort ?? "curated";
  return out.sort((a, b) => {
    if (sort === "name") return a.name.localeCompare(b.name, "fa");
    if (sort === "newest" && a.isNew !== b.isNew) return a.isNew ? -1 : 1;
    return a.order - b.order;
  });
}

const normalize = (s: string) =>
  s.toLowerCase().replace(/[ي]/g, "ی").replace(/[ك]/g, "ک").replace(/\u200c/g, " ").trim();

export function searchProducts(list: Product[], query: string, categoryLabels: Record<CategoryId, string>): Product[] {
  const q = normalize(query);
  if (!q) return [];
  return list.filter((p) =>
    normalize(`${p.name} ${p.description} ${p.material} ${categoryLabels[p.category]}`).includes(q),
  );
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

/** Demo promo code: recognised by the interface only, it changes nothing about an order. */
export const DEMO_PROMO_CODE = "MODENA";
export function isDemoPromo(code: string): boolean {
  return code.trim().toUpperCase() === DEMO_PROMO_CODE;
}

export const faNum = (n: number) => n.toLocaleString("fa-IR");
