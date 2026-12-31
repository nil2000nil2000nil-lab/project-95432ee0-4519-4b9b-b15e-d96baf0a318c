import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";

import { getProduct, type ColorId } from "@/data/modena";

export type CartItem = { key: string; productId: string; color: ColorId; size: string; qty: number };
export type Panel = "cart" | "wishlist" | "search" | "sizeGuide" | "menu" | "contact" | null;

type ShopState = {
  cart: CartItem[];
  cartCount: number;
  wishlist: string[];
  panel: Panel;
  quickViewId: string | null;
  openPanel: (p: Panel) => void;
  openQuickView: (id: string | null) => void;
  addToCart: (productId: string, color: ColorId, size: string, silent?: boolean) => void;
  setQty: (key: string, qty: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
};

const ShopContext = createContext<ShopState | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [panel, setPanel] = useState<Panel>(null);
  const [quickViewId, setQuickViewId] = useState<string | null>(null);

  const addToCart = useCallback((productId: string, color: ColorId, size: string, silent = false) => {
    const key = `${productId}|${color}|${size}`;
    setCart((prev) => {
      const found = prev.find((i) => i.key === key);
      if (found) return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { key, productId, color, size, qty: 1 }];
    });
    if (!silent) {
      const name = getProduct(productId)?.name ?? "";
      toast(`«${name}» به سبد افزوده شد`, {
        action: { label: "مشاهده سبد", onClick: () => setPanel("cart") },
      });
    }
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setCart((prev) => (qty <= 0 ? prev.filter((i) => i.key !== key) : prev.map((i) => (i.key === key ? { ...i, qty } : i))));
  }, []);
  const removeFromCart = useCallback((key: string) => setCart((prev) => prev.filter((i) => i.key !== key)), []);
  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const has = wishlist.includes(productId);
      const name = getProduct(productId)?.name ?? "";
      setWishlist(has ? wishlist.filter((id) => id !== productId) : [...wishlist, productId]);
      toast(has ? `«${name}» از علاقه‌مندی‌ها برداشته شد` : `«${name}» به علاقه‌مندی‌ها افزوده شد`);
    },
    [wishlist],
  );

  const value = useMemo<ShopState>(
    () => ({
      cart,
      cartCount: cart.reduce((n, i) => n + i.qty, 0),
      wishlist,
      panel,
      quickViewId,
      openPanel: setPanel,
      openQuickView: setQuickViewId,
      addToCart,
      setQty,
      removeFromCart,
      clearCart,
      toggleWishlist,
    }),
    [cart, wishlist, panel, quickViewId, addToCart, setQty, removeFromCart, clearCart, toggleWishlist],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop(): ShopState {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside ShopProvider");
  return ctx;
}
