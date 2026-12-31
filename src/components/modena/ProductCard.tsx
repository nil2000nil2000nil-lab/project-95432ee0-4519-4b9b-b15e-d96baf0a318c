import { Eye, Heart, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { categoryLabels, type ColorId, type Product } from "@/data/modena";
import { cn } from "@/lib/utils";
import { useShop } from "@/store/shop";

import { Reveal, SizeChips, Swatches } from "./ui";

export function WishlistButton({ productId, className }: { productId: string; className?: string }) {
  const { wishlist, toggleWishlist } = useShop();
  const active = wishlist.includes(productId);
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
      onClick={() => toggleWishlist(productId)}
      className={cn(
        "grid size-10 cursor-pointer place-items-center rounded-full bg-ivory/90 text-espresso shadow-soft backdrop-blur-sm transition-colors duration-300 hover:bg-ivory",
        className,
      )}
    >
      <Heart key={String(active)} className={cn("size-[18px]", active && "heart-pop fill-mocha text-mocha")} strokeWidth={1.5} />
    </button>
  );
}

export function ProductCard({ product, index = 0, tag }: { product: Product; index?: number; tag?: string }) {
  const { addToCart, openQuickView } = useShop();
  const [color, setColor] = useState<ColorId | undefined>(product.colors[0]);
  const [size, setSize] = useState<string | undefined>(product.sizes.length === 1 ? product.sizes[0] : undefined);
  const [shake, setShake] = useState(0);
  const badge = tag ?? (product.isNew ? "جدید" : undefined);

  const add = () => {
    if (!size || !color) {
      setShake((n) => n + 1);
      toast("ابتدا سایز را انتخاب کنید");
      return;
    }
    addToCart(product.id, color, size);
  };

  return (
    <Reveal as="article" delay={(index % 4) * 90} className="group flex flex-col" data-product={product.id}>
      <div className="relative overflow-hidden bg-beige">
        <button
          type="button"
          onClick={() => openQuickView(product.id)}
          aria-label={`مشاهده سریع ${product.name}`}
          className="block w-full cursor-pointer"
        >
          <img
            src={product.image}
            alt={product.name}
            width={880}
            height={1100}
            loading="lazy"
            decoding="async"
            className={cn(
              "aspect-[4/5] w-full object-cover transition-all duration-[1200ms] ease-lux group-hover:scale-[1.05]",
              product.styledImage && "group-hover:opacity-0",
            )}
          />
          {product.styledImage && (
            <img
              src={product.styledImage}
              alt=""
              aria-hidden
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full scale-[1.04] object-cover object-top opacity-0 transition-all duration-[1200ms] ease-lux group-hover:scale-100 group-hover:opacity-100"
            />
          )}
        </button>
        {badge && (
          <span className="absolute start-3 top-3 bg-ivory/90 px-2.5 py-1 text-[11px] tracking-wide text-mocha-deep backdrop-blur-sm">
            {badge}
          </span>
        )}
        <WishlistButton productId={product.id} className="absolute end-3 top-3" />
        <button
          type="button"
          onClick={() => openQuickView(product.id)}
          className="absolute inset-x-3 bottom-3 hidden h-10 translate-y-3 cursor-pointer items-center justify-center gap-2 bg-ivory/95 text-[13px] text-espresso opacity-0 backdrop-blur-sm transition-all duration-500 ease-lux hover:bg-espresso hover:text-ivory group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100 md:flex"
        >
          <Eye className="size-4" strokeWidth={1.5} />
          مشاهده سریع
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <p className="text-xs text-taupe">{categoryLabels[product.category]}</p>
        <h3 className="mt-1 text-[15px] font-medium leading-7 text-espresso">{product.name}</h3>
        <div className="mt-3 flex min-h-8 items-center justify-between gap-3">
          <Swatches ids={product.colors} value={color} onChange={setColor} size="sm" />
          <button
            type="button"
            onClick={add}
            aria-label={`افزودن ${product.name} به سبد`}
            className="grid size-9 shrink-0 cursor-pointer place-items-center border border-espresso/25 text-espresso transition-colors duration-300 hover:border-espresso hover:bg-espresso hover:text-ivory"
          >
            <Plus className="size-4" strokeWidth={1.5} />
          </button>
        </div>
        <div key={shake} className={cn("mt-3", shake > 0 && !size && "field-shake")}>
          <SizeChips sizes={product.sizes} value={size} onChange={setSize} compact label={`سایز ${product.name}`} />
        </div>
      </div>
    </Reveal>
  );
}
