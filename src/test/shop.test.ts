import { describe, expect, it } from "vitest";

import { categoryLabels, products } from "@/data/modena";
import { filterProducts, isDemoPromo, isValidEmail, searchProducts } from "@/lib/shop";

describe("catalogue filtering", () => {
  it("keeps only products of the chosen category, colour and size", () => {
    const out = filterProducts(products, { cat: "shoes", color: "mocha", size: "38" });
    expect(out.map((p) => p.id)).toEqual(["loafers-mocha"]);
  });

  it("sorts new pieces first for the newest sort, without using prices", () => {
    const out = filterProducts(products, { sort: "newest" });
    const firstOld = out.findIndex((p) => !p.isNew);
    expect(out.slice(0, firstOld).every((p) => p.isNew)).toBe(true);
    expect(out.slice(firstOld).some((p) => p.isNew)).toBe(false);
    expect(products.every((p) => !("price" in p))).toBe(true);
  });
});

describe("search", () => {
  it("finds products by Persian name or category", () => {
    expect(searchProducts(products, "کیف", categoryLabels).map((p) => p.id).sort()).toEqual(["bag-ivory", "bag-mocha"]);
    expect(searchProducts(products, "  ", categoryLabels)).toEqual([]);
  });
});

describe("forms", () => {
  it("validates newsletter emails", () => {
    expect(isValidEmail("name@example.com")).toBe(true);
    expect(isValidEmail("name@example")).toBe(false);
    expect(isValidEmail("")).toBe(false);
  });

  it("recognises only the demo promo code", () => {
    expect(isDemoPromo(" modena ")).toBe(true);
    expect(isDemoPromo("SALE50")).toBe(false);
  });
});
