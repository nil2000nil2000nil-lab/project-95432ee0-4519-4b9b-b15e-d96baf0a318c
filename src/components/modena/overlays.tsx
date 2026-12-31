import { AtSign, Heart, Mail, MessageCircle, Minus, Phone, Plus, Ruler, Search, ShoppingBag, Trash2, X } from "lucide-react";
import { useEffect, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { toast } from "sonner";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { categoryLabels, colors, contact, getProduct, looks, products, shoeChart, sizeChart, type ColorId, type Product } from "@/data/modena";
import { faNum, searchProducts } from "@/lib/shop";
import { cn } from "@/lib/utils";
import { useShop } from "@/store/shop";

import { WishlistButton } from "./ProductCard";
import { btn, SizeChips, Swatches } from "./ui";

function EmptyState({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return (
    <div className="enter-fade flex flex-1 flex-col items-center justify-center px-6 text-center">
      <span className="grid size-14 place-items-center rounded-full border border-sand text-mocha">{icon}</span>
      <p className="mt-5 text-base text-espresso">{title}</p>
      <p className="mt-2 text-sm leading-7 text-taupe">{text}</p>
    </div>
  );
}

/* ---------- Cart drawer ---------- */
export function CartDrawer() {
  const { panel, openPanel, cart, cartCount, setQty, removeFromCart, clearCart } = useShop();
  return (
    <Sheet open={panel === "cart"} onOpenChange={(o) => openPanel(o ? "cart" : null)}>
      <SheetContent side="left" className="flex w-full flex-col gap-0 bg-ivory p-0 sm:max-w-md">
        <SheetHeader className="border-b border-sand/50 px-6 py-5">
          <SheetTitle className="text-lg font-medium">سبد خرید</SheetTitle>
          <SheetDescription>{cartCount ? `${faNum(cartCount)} قطعه در سبد` : "سبد شما خالی است"}</SheetDescription>
        </SheetHeader>
        {cart.length === 0 ? (
          <EmptyState icon={<ShoppingBag className="size-5" strokeWidth={1.5} />} title="هنوز قطعه‌ای انتخاب نکرده‌اید" text="رنگ و سایز دلخواه را انتخاب کنید و قطعه را به سبد بیفزایید." />
        ) : (
          <>
            <ul className="flex-1 divide-y divide-sand/40 overflow-y-auto px-6">
              {cart.map((item) => {
                const p = getProduct(item.productId);
                if (!p) return null;
                return (
                  <li key={item.key} className="enter-up flex gap-4 py-5">
                    <img src={p.image} alt="" width={80} height={100} className="h-[100px] w-20 shrink-0 bg-beige object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[15px] font-medium text-espresso">{p.name}</p>
                      <p className="mt-1 text-xs text-taupe">
                        رنگ {colors[item.color].name} · سایز <span dir="ltr">{item.size}</span>
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center border border-espresso/20">
                          <button type="button" aria-label={`کاهش تعداد ${p.name}`} onClick={() => setQty(item.key, item.qty - 1)} className="grid size-8 cursor-pointer place-items-center hover:bg-beige">
                            <Minus className="size-3.5" />
                          </button>
                          <span className="w-8 text-center text-sm" aria-label="تعداد">
                            {faNum(item.qty)}
                          </span>
                          <button type="button" aria-label={`افزایش تعداد ${p.name}`} onClick={() => setQty(item.key, item.qty + 1)} className="grid size-8 cursor-pointer place-items-center hover:bg-beige">
                            <Plus className="size-3.5" />
                          </button>
                        </div>
                        <button type="button" aria-label={`حذف ${p.name} از سبد`} onClick={() => removeFromCart(item.key)} className="grid size-8 cursor-pointer place-items-center text-taupe transition-colors hover:text-destructive">
                          <Trash2 className="size-4" strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="border-t border-sand/50 px-6 py-5">
              <p className="text-xs leading-6 text-taupe">این نسخه نمایشی است؛ قیمت، پرداخت و ثبت سفارش در آن فعال نیست.</p>
              <button
                type="button"
                onClick={() => toast("این نسخه نمایشی است و سفارشی ثبت نشد.")}
                className={cn(btn({ variant: "dark" }), "mt-4 w-full")}
              >
                ادامهٔ فرایند (نمایشی)
              </button>
              <button type="button" onClick={clearCart} className="mt-3 w-full cursor-pointer text-center text-xs text-taupe hover:text-espresso">
                خالی کردن سبد
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

/* ---------- Wishlist drawer ---------- */
export function WishlistDrawer() {
  const { panel, openPanel, wishlist, toggleWishlist, openQuickView } = useShop();
  const items = wishlist.map(getProduct).filter((p): p is Product => p !== undefined);
  return (
    <Sheet open={panel === "wishlist"} onOpenChange={(o) => openPanel(o ? "wishlist" : null)}>
      <SheetContent side="left" className="flex w-full flex-col gap-0 bg-ivory p-0 sm:max-w-md">
        <SheetHeader className="border-b border-sand/50 px-6 py-5">
          <SheetTitle className="text-lg font-medium">علاقه‌مندی‌ها</SheetTitle>
          <SheetDescription>{items.length ? `${faNum(items.length)} قطعه` : "فهرست شما خالی است"}</SheetDescription>
        </SheetHeader>
        {items.length === 0 ? (
          <EmptyState icon={<Heart className="size-5" strokeWidth={1.5} />} title="قطعه‌ای را نشان نکرده‌اید" text="با لمس نشان قلب روی هر قطعه، آن را این‌جا نگه دارید." />
        ) : (
          <ul className="flex-1 divide-y divide-sand/40 overflow-y-auto px-6">
            {items.map((p) => (
              <li key={p.id} className="enter-up flex items-center gap-4 py-5">
                <img src={p.image} alt="" width={80} height={100} className="h-[100px] w-20 shrink-0 bg-beige object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-taupe">{categoryLabels[p.category]}</p>
                  <p className="truncate text-[15px] font-medium text-espresso">{p.name}</p>
                  <div className="mt-3 flex gap-4 text-sm">
                    <button
                      type="button"
                      onClick={() => {
                        openPanel(null);
                        openQuickView(p.id);
                      }}
                      className="link-line cursor-pointer text-mocha"
                    >
                      انتخاب رنگ و سایز
                    </button>
                    <button type="button" onClick={() => toggleWishlist(p.id)} className="cursor-pointer text-taupe hover:text-destructive" aria-label={`حذف ${p.name} از علاقه‌مندی‌ها`}>
                      حذف
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </SheetContent>
    </Sheet>
  );
}

/* ---------- Search overlay ---------- */
export function SearchOverlay() {
  const { panel, openPanel, openQuickView } = useShop();
  const [q, setQ] = useState("");
  const open = panel === "search";
  useEffect(() => {
    if (!open) setQ("");
  }, [open]);
  const results = searchProducts(products, q, categoryLabels);
  const suggestions = ["پالتو", "شال", "کیف", "چرم", "آیوری"];
  return (
    <Dialog open={open} onOpenChange={(o) => openPanel(o ? "search" : null)}>
      <DialogContent className="top-0 max-h-[90svh] max-w-none translate-y-0 gap-0 overflow-y-auto border-0 bg-ivory p-0 data-[state=closed]:slide-out-to-top-4 data-[state=open]:slide-in-from-top-4 sm:rounded-none">
        <div className="container-lux py-8 md:py-12">
          <DialogHeader>
            <DialogTitle className="eyebrow text-mocha">
              <span dir="ltr">Search</span>
            </DialogTitle>
            <DialogDescription className="sr-only">جستجو در محصولات مدنا</DialogDescription>
          </DialogHeader>
          <div className="mt-4 flex items-center gap-3 border-b border-espresso/30 pb-3 focus-within:border-espresso">
            <Search className="size-5 shrink-0 text-taupe" strokeWidth={1.5} />
            <label htmlFor="search-input" className="sr-only">
              جستجوی محصول
            </label>
            <input
              id="search-input"
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="نام قطعه، دسته یا جنس را بنویسید…"
              className="h-12 min-w-0 flex-1 bg-transparent text-lg text-espresso placeholder:text-taupe/60 focus:outline-hidden md:text-2xl"
            />
            {q && (
              <button type="button" onClick={() => setQ("")} aria-label="پاک کردن جستجو" className="grid size-9 cursor-pointer place-items-center text-taupe hover:text-espresso">
                <X className="size-4" />
              </button>
            )}
          </div>

          {!q.trim() ? (
            <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-taupe">پیشنهادها:</span>
              {suggestions.map((s) => (
                <button key={s} type="button" onClick={() => setQ(s)} className="cursor-pointer border border-espresso/20 px-3 py-1.5 transition-colors hover:border-espresso">
                  {s}
                </button>
              ))}
            </div>
          ) : results.length === 0 ? (
            <p className="enter-fade mt-8 text-taupe" role="status">
              برای «{q}» قطعه‌ای پیدا نشد. واژهٔ کوتاه‌تر یا نام دسته را امتحان کنید.
            </p>
          ) : (
            <>
              <p className="mt-6 text-sm text-taupe" role="status">
                {faNum(results.length)} نتیجه
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
                {results.map((p, i) => (
                  <li key={p.id} className="enter-up" style={{ "--d": `${i * 50}ms` } as CSSProperties}>
                    <button
                      type="button"
                      onClick={() => {
                        openPanel(null);
                        openQuickView(p.id);
                      }}
                      className="group block w-full cursor-pointer text-start"
                    >
                      <span className="block overflow-hidden bg-beige">
                        <img src={p.image} alt="" width={220} height={275} className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-lux group-hover:scale-105" />
                      </span>
                      <span className="mt-2 block text-xs text-taupe">{categoryLabels[p.category]}</span>
                      <span className="block text-sm text-espresso">{p.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ---------- Size guide ---------- */
export function SizeGuide() {
  const { panel, openPanel } = useShop();
  const th = "border-b border-sand/60 px-3 py-3 text-start text-xs font-medium text-taupe";
  const td = "border-b border-sand/30 px-3 py-3 text-sm text-espresso";
  return (
    <Dialog open={panel === "sizeGuide"} onOpenChange={(o) => openPanel(o ? "sizeGuide" : null)}>
      <DialogContent className="max-h-[90svh] max-w-2xl overflow-y-auto border-sand/60 bg-ivory p-6 md:p-10">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-xl font-medium">
            <Ruler className="size-5 text-bronze" strokeWidth={1.5} />
            راهنمای سایز
          </DialogTitle>
          <DialogDescription className="leading-7">
            اندازه‌ها به سانتی‌متر و به‌صورت نمونهٔ عمومی آمده‌اند و اندازهٔ رسمی محصولات مدنا نیستند.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-2">
          <h3 className="text-sm font-medium text-mocha">مانتو، پالتو و پوشاک</h3>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className={th}>سایز</th>
                  <th className={th}>دور سینه</th>
                  <th className={th}>دور کمر</th>
                  <th className={th}>دور باسن</th>
                </tr>
              </thead>
              <tbody>
                {sizeChart.map((r) => (
                  <tr key={r.size} className="transition-colors hover:bg-beige/50">
                    <td className={cn(td, "font-medium")}>{faNum(Number(r.size))}</td>
                    <td className={td}>{r.bust}</td>
                    <td className={td}>{r.waist}</td>
                    <td className={td}>{r.hip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 className="mt-8 text-sm font-medium text-mocha">کفش</h3>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className={th}>سایز</th>
                  {shoeChart.map((r) => (
                    <th key={r.size} className={th}>
                      {faNum(Number(r.size))}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={cn(td, "font-medium")}>طول کف پا</td>
                  {shoeChart.map((r) => (
                    <td key={r.size} className={td}>
                      {r.length}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          <ul className="mt-6 space-y-1.5 text-xs leading-6 text-taupe">
            <li>• متر را بدون کشیدگی و روی لباس نازک دور بدن بگیرید.</li>
            <li>• اگر بین دو سایز هستید، برای پالتو سایز بزرگ‌تر راحت‌تر است.</li>
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ---------- Quick view ---------- */
function ZoomImage({ src, alt }: { src: string; alt: string }) {
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const move = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };
  return (
    <button
      type="button"
      onClick={(e) => {
        move(e);
        setZoom((z) => !z);
      }}
      onMouseMove={zoom ? move : undefined}
      onMouseLeave={() => setZoom(false)}
      aria-label={zoom ? "کوچک‌نمایی تصویر" : "بزرگ‌نمایی تصویر"}
      aria-pressed={zoom}
      className={cn("block size-full overflow-hidden bg-beige", zoom ? "cursor-zoom-out" : "cursor-zoom-in")}
    >
      <img
        key={src}
        src={src}
        alt={alt}
        width={880}
        height={1100}
        className="enter-fade size-full object-cover object-top transition-transform duration-500 ease-lux"
        style={{ transformOrigin: origin, transform: zoom ? "scale(2.1)" : "scale(1)" }}
      />
    </button>
  );
}

function QuickViewBody({ product }: { product: Product }) {
  const { addToCart, openPanel, openQuickView } = useShop();
  const gallery = [product.image, ...(product.styledImage ? [product.styledImage] : [])];
  const [img, setImg] = useState(0);
  const [color, setColor] = useState<ColorId | undefined>(product.colors[0]);
  const [size, setSize] = useState<string | undefined>(product.sizes.length === 1 ? product.sizes[0] : undefined);
  const [needSize, setNeedSize] = useState(0);
  const pairs = looks
    .filter((l) => l.productIds.includes(product.id))
    .flatMap((l) => l.productIds)
    .filter((id, i, a) => id !== product.id && a.indexOf(id) === i)
    .map(getProduct)
    .filter((p): p is Product => p !== undefined)
    .slice(0, 4);

  const add = () => {
    if (!size || !color) {
      setNeedSize((n) => n + 1);
      return;
    }
    addToCart(product.id, color, size);
  };

  return (
    <div className="grid md:grid-cols-2">
      <div className="relative">
        <div className="aspect-[4/5] md:aspect-auto md:h-full md:min-h-[560px]">
          <ZoomImage src={gallery[img] ?? product.image} alt={product.name} />
        </div>
        {gallery.length > 1 && (
          <div className="absolute bottom-3 start-3 flex gap-2">
            {gallery.map((g, i) => (
              <button
                key={g}
                type="button"
                onClick={() => setImg(i)}
                aria-label={`تصویر ${faNum(i + 1)}`}
                aria-pressed={img === i}
                className={cn("h-16 w-12 cursor-pointer overflow-hidden border-2 transition-all duration-300", img === i ? "border-ivory" : "border-transparent opacity-70 hover:opacity-100")}
              >
                <img src={g} alt="" className="size-full object-cover object-top" />
              </button>
            ))}
          </div>
        )}
        <WishlistButton productId={product.id} className="absolute start-3 top-3" />
      </div>

      <div className="flex flex-col p-6 md:p-10">
        <p className="enter-fade text-xs text-taupe">{categoryLabels[product.category]}</p>
        <DialogTitle className="enter-up mt-2 text-2xl font-medium leading-relaxed text-espresso">{product.name}</DialogTitle>
        <DialogDescription className="enter-up mt-3 text-[15px] leading-8 text-taupe" style={{ "--d": "80ms" } as CSSProperties}>
          {product.description}
        </DialogDescription>
        <p className="mt-2 text-sm text-taupe">جنس: {product.material}</p>

        <div className="mt-7">
          <p className="mb-3 text-sm text-espresso">
            رنگ: <span className="text-taupe">{color ? colors[color].name : ""}</span>
          </p>
          <Swatches ids={product.colors} value={color} onChange={setColor} />
        </div>

        <div className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm text-espresso">سایز</p>
            <button type="button" onClick={() => openPanel("sizeGuide")} className="link-line inline-flex cursor-pointer items-center gap-1.5 text-xs text-mocha">
              <Ruler className="size-3.5" strokeWidth={1.5} />
              راهنمای سایز
            </button>
          </div>
          <div key={needSize} className={cn(needSize > 0 && !size && "field-shake")}>
            <SizeChips sizes={product.sizes} value={size} onChange={setSize} />
          </div>
          <p role="alert" className="mt-2 min-h-5 text-xs text-destructive">
            {needSize > 0 && !size ? "لطفاً سایز را انتخاب کنید." : ""}
          </p>
        </div>

        <button type="button" onClick={add} className={cn(btn({ variant: "dark" }), "mt-3 w-full")}>
          <ShoppingBag className="size-4" strokeWidth={1.5} />
          افزودن به سبد
        </button>

        {pairs.length > 0 && (
          <div className="mt-8 border-t border-sand/50 pt-6">
            <p className="text-sm text-espresso">با این قطعه ست می‌شود</p>
            <ul className="mt-3 flex gap-3">
              {pairs.map((p) => (
                <li key={p.id} className="w-16">
                  <button type="button" onClick={() => openQuickView(p.id)} className="group block cursor-pointer" aria-label={p.name} title={p.name}>
                    <span className="block overflow-hidden bg-beige">
                      <img src={p.image} alt="" width={64} height={80} className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export function QuickView() {
  const { quickViewId, openQuickView } = useShop();
  const product = quickViewId ? getProduct(quickViewId) : undefined;
  return (
    <Dialog open={Boolean(product)} onOpenChange={(o) => !o && openQuickView(null)}>
      <DialogContent className="max-h-[92svh] max-w-4xl gap-0 overflow-y-auto border-0 bg-ivory p-0 sm:rounded-none">
        {product && <QuickViewBody key={product.id} product={product} />}
      </DialogContent>
    </Dialog>
  );
}

/* ---------- Persistent floating contact button ---------- */
const contactRows = [
  { key: "phone", label: "تلفن", icon: Phone, href: (v: string) => `tel:${v}` },
  { key: "whatsapp", label: "واتس‌اپ", icon: MessageCircle, href: (v: string) => `https://wa.me/${v.replace(/\D/g, "")}` },
  { key: "instagram", label: "اینستاگرام", icon: AtSign, href: (v: string) => `https://instagram.com/${v.replace(/^@/, "")}` },
  { key: "email", label: "ایمیل", icon: Mail, href: (v: string) => `mailto:${v}` },
] as const;

export function ContactFab() {
  const { panel, openPanel } = useShop();
  const open = panel === "contact";
  return (
    <Popover open={open} onOpenChange={(o) => openPanel(o ? "contact" : null)}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label="تماس با ما"
          className="enter-float group fixed bottom-5 left-4 z-40 flex h-14 cursor-pointer items-center gap-2.5 rounded-full bg-mocha px-[17px] text-ivory shadow-float transition-all duration-500 ease-lux hover:-translate-y-1 hover:bg-mocha-deep md:bottom-8 md:left-8 md:pe-6"
          style={{ "--d": "1400ms" } as CSSProperties}
        >
          <span className="relative grid size-5 place-items-center">
            <MessageCircle className={cn("absolute size-5 transition-all duration-500 ease-lux", open && "rotate-90 scale-0 opacity-0")} strokeWidth={1.5} />
            <X className={cn("absolute size-5 transition-all duration-500 ease-lux", !open && "-rotate-90 scale-0 opacity-0")} strokeWidth={1.5} />
          </span>
          <span className="hidden text-sm md:block">تماس با ما</span>
        </button>
      </PopoverTrigger>
      <PopoverContent side="top" align="start" sideOffset={14} collisionPadding={16} className="w-[min(20rem,calc(100vw-2rem))] border-sand/60 bg-ivory p-0 shadow-soft">
        <div className="bg-mocha-deep px-5 py-4 text-ivory">
          <p className="text-base font-medium">تماس با مدنا</p>
          <p className="mt-1 text-xs leading-6 text-beige/80">راه‌های ارتباطی مدنا به‌زودی این‌جا قرار می‌گیرد.</p>
        </div>
        <ul className="divide-y divide-sand/40 px-5">
          {contactRows.map(({ key, label, icon: Icon, href }, i) => {
            const value = contact[key];
            return (
              <li key={key} className="enter-up flex items-center gap-3 py-3.5" style={{ "--d": `${i * 60}ms` } as CSSProperties}>
                <span className="grid size-9 place-items-center rounded-full bg-beige text-mocha-deep">
                  <Icon className="size-4" strokeWidth={1.5} />
                </span>
                <span className="flex-1 text-sm text-espresso">{label}</span>
                {value ? (
                  <a href={href(value)} className="link-line text-sm text-mocha" dir="ltr">
                    {value}
                  </a>
                ) : (
                  <span className="text-xs text-taupe">به‌زودی</span>
                )}
              </li>
            );
          })}
        </ul>
      </PopoverContent>
    </Popover>
  );
}
