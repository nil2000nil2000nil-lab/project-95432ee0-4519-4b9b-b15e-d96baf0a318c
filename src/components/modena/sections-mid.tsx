import { ArrowLeft, Check, Eye, Ruler, SlidersHorizontal, X } from "lucide-react";
import { useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { categoryLabels, colors, getProduct, images, looks, products, type CategoryId, type ColorId, type Product } from "@/data/modena";
import { DEMO_PROMO_CODE, faNum, filterProducts, isDemoPromo, sortLabels, type Filters, type SortId } from "@/lib/shop";
import { cn } from "@/lib/utils";
import { useShop } from "@/store/shop";

import { ProductCard } from "./ProductCard";
import { btn, Reveal, SectionHeading, SizeChips } from "./ui";
import { useFilters, withFilter } from "./use-filters";

/* ===== 08 — Complete the look ===== */
export function CompleteLook() {
  const { addToCart, openQuickView, openPanel } = useShop();
  const [lookId, setLookId] = useState(looks[0]?.id ?? "");
  const [sizes, setSizes] = useState<Record<string, string>>({});
  const look = looks.find((l) => l.id === lookId) ?? looks[0];
  if (!look) return null;
  const items = look.productIds.map(getProduct).filter((p): p is Product => p !== undefined);
  const sizeOf = (p: Product) => (p.sizes.length === 1 ? p.sizes[0] : sizes[`${look.id}:${p.id}`]);

  const addAll = () => {
    const missing = items.find((p) => !sizeOf(p));
    if (missing) {
      toast(`سایز «${missing.name}» را انتخاب کنید`);
      return;
    }
    for (const p of items) {
      const size = sizeOf(p);
      const color = p.colors[0];
      if (size && color) addToCart(p.id, color, size, true);
    }
    toast(`ست «${look.title}» با ${faNum(items.length)} قطعه به سبد افزوده شد`, {
      action: { label: "مشاهده سبد", onClick: () => openPanel("cart") },
    });
  };

  return (
    <section id="looks" className="bg-beige py-20 md:py-28">
      <div className="container-lux">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Complete the Look"
            title="ست‌های پیشنهادی مدنا"
            text="یک استایل کامل، از پالتو تا کفش. هر ست را با هم ببینید و همهٔ قطعات را یک‌جا انتخاب کنید."
          />
          <Reveal variant="fade" role="tablist" aria-label="انتخاب ست" className="flex gap-2">
            {looks.map((l) => (
              <button
                key={l.id}
                type="button"
                role="tab"
                aria-selected={l.id === look.id}
                onClick={() => setLookId(l.id)}
                className={cn(
                  "cursor-pointer border px-4 py-2 text-start transition-all duration-500 ease-lux",
                  l.id === look.id ? "border-espresso bg-espresso text-ivory" : "border-espresso/25 text-espresso hover:border-espresso",
                )}
              >
                <span className="font-latin block text-[11px] italic opacity-70" dir="ltr">
                  {l.latin}
                </span>
                <span className="block text-sm">{l.title}</span>
              </button>
            ))}
          </Reveal>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-12" role="tabpanel">
          <Reveal variant="mask" className="relative overflow-hidden bg-sand lg:col-span-6">
            <img
              key={look.id}
              src={look.image}
              alt={`ست کامل ${look.title}`}
              width={880}
              height={1173}
              loading="lazy"
              decoding="async"
              className="enter-image aspect-[3/4] w-full object-cover object-top"
            />
            <div className="absolute bottom-0 start-0 bg-ivory px-5 py-3">
              <p className="font-latin text-xs italic text-mocha" dir="ltr" style={{ textAlign: "right" }}>
                {look.latin}
              </p>
              <p className="text-sm text-espresso">{faNum(items.length)} قطعهٔ هماهنگ</p>
            </div>
          </Reveal>

          <div className="lg:col-span-6">
            <p key={look.id} className="enter-fade text-xl font-light leading-9 text-espresso md:text-2xl md:leading-10">
              {look.note}
            </p>
            <ul className="mt-8 divide-y divide-espresso/10 border-y border-espresso/10">
              {items.map((p, i) => (
                <li key={`${look.id}-${p.id}`} className="enter-up flex items-center gap-4 py-4" style={{ "--d": `${i * 80}ms` } as CSSProperties}>
                  <button type="button" onClick={() => openQuickView(p.id)} className="shrink-0 cursor-pointer overflow-hidden bg-ivory" aria-label={`مشاهده سریع ${p.name}`}>
                    <img src={p.image} alt="" width={88} height={110} loading="lazy" decoding="async" className="h-[84px] w-[68px] object-cover transition-transform duration-700 ease-lux hover:scale-110" />
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-taupe">{categoryLabels[p.category]}</p>
                    <p className="truncate text-[15px] font-medium text-espresso">{p.name}</p>
                    {p.sizes.length > 1 && (
                      <div className="mt-2">
                        <SizeChips
                          sizes={p.sizes}
                          value={sizeOf(p)}
                          onChange={(s) => setSizes((prev) => ({ ...prev, [`${look.id}:${p.id}`]: s }))}
                          compact
                          label={`سایز ${p.name} در ست`}
                        />
                      </div>
                    )}
                  </div>
                  <span className="hidden text-xs text-bronze sm:block">{faNum(i + 1).padStart(2, "۰")}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button type="button" onClick={addAll} className={btn({ variant: "dark" })}>
                افزودن کل ست به سبد
              </button>
              <button type="button" onClick={() => openPanel("sizeGuide")} className="link-line inline-flex cursor-pointer items-center gap-2 text-sm text-mocha">
                <Ruler className="size-4" strokeWidth={1.5} />
                راهنمای سایز
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===== 09 — Editorial campaign ===== */
export function Editorial() {
  return (
    <section id="editorial" className="relative overflow-hidden bg-mocha text-ivory">
      <div className="container-lux grid items-stretch grid-cols-1 lg:grid-cols-12">
        <div className="relative py-16 md:py-24 lg:col-span-6 lg:py-32">
          <Reveal variant="fade" className="font-latin text-[3.4rem] italic leading-none text-beige/90 md:text-8xl" dir="ltr" style={{ textAlign: "right" }}>
            Modern
            <br />
            Classic
          </Reveal>
          <Reveal as="h2" delay={150} className="mt-8 text-2xl font-medium leading-relaxed md:text-4xl md:leading-relaxed">
            کلاسیک، به روایت امروز
          </Reveal>
          <Reveal as="p" delay={250} className="mt-5 max-w-md text-[15px] leading-8 text-ivory/85">
            بلیزر مشکی، شلوار آیوری و خطوطی که هیچ‌وقت کهنه نمی‌شوند. مدنا لباس را برای ماندن طراحی می‌کند، نه برای
            یک فصل.
          </Reveal>
          <Reveal delay={350} className="mt-9 flex items-center gap-6">
            <a href="#pieces" className={btn({ variant: "light" })}>
              دیدن قطعات
              <ArrowLeft className="size-4" strokeWidth={1.5} />
            </a>
            <span className="hidden text-xs tracking-widest text-beige/70 sm:block">فصل پاییز و زمستان</span>
          </Reveal>
        </div>
        <div className="relative lg:col-span-5 lg:col-start-8">
          <Reveal variant="mask" className="relative -mx-5 h-[70vw] max-h-[560px] overflow-hidden md:mx-0 lg:absolute lg:inset-y-0 lg:h-auto lg:max-h-none lg:w-full">
            <img
              src={images.editorial}
              alt="مدل با بلیزر مشکی و شلوار آیوری کنار دیوار بژ"
              width={1104}
              height={1472}
              loading="lazy"
              decoding="async"
              className="parallax-img size-full object-cover object-[50%_60%]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ===== 10 — Selected pieces (filterable catalogue) ===== */
const catOptions = Object.keys(categoryLabels) as CategoryId[];
const colorOptions = [...new Set(products.flatMap((p) => p.colors))];
const sizeOptions = ["36", "37", "38", "39", "40", "42", "44", "S", "M", "L"];
const sortOptions = Object.keys(sortLabels) as SortId[];

function Chip({ active, onClick, children, label }: { active: boolean; onClick: () => void; children: ReactNode; label?: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={label}
      onClick={onClick}
      className={cn(
        "h-9 cursor-pointer border px-3.5 text-[13px] transition-colors duration-300",
        active ? "border-espresso bg-espresso text-ivory" : "border-espresso/20 text-espresso hover:border-espresso",
      )}
    >
      {children}
    </button>
  );
}

function FilterControls({ filters, onChange }: { filters: Filters; onChange: (f: Filters) => void }) {
  const toggle = <K extends keyof Filters>(key: K, value: Filters[K]) => onChange(withFilter(filters, key, filters[key] === value ? undefined : value));
  return (
    <div className="grid gap-6 grid-cols-1 lg:grid-cols-[1.4fr_1fr_1.2fr_auto] lg:gap-8">
      <fieldset>
        <legend className="mb-3 text-xs text-taupe">دسته‌بندی</legend>
        <div className="flex flex-wrap gap-2">
          <Chip active={!filters.cat} onClick={() => onChange(withFilter(filters, "cat", undefined))}>
            همه
          </Chip>
          {catOptions.map((c) => (
            <Chip key={c} active={filters.cat === c} onClick={() => toggle("cat", c)}>
              {categoryLabels[c]}
            </Chip>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-3 text-xs text-taupe">رنگ</legend>
        <div className="flex flex-wrap gap-2.5">
          {colorOptions.map((id: ColorId) => (
            <button
              key={id}
              type="button"
              aria-pressed={filters.color === id}
              aria-label={`رنگ ${colors[id].name}`}
              title={colors[id].name}
              onClick={() => toggle("color", id)}
              className={cn(
                "grid size-9 cursor-pointer place-items-center rounded-full transition-all duration-300 ease-lux",
                filters.color === id ? "ring-1 ring-espresso ring-offset-2 ring-offset-ivory" : "hover:scale-110",
              )}
            >
              <span className="size-full rounded-full border border-espresso/15" style={{ backgroundColor: colors[id].hex }} />
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-3 text-xs text-taupe">سایز</legend>
        <div className="flex flex-wrap gap-1.5">
          {sizeOptions.map((s) => (
            <Chip key={s} active={filters.size === s} onClick={() => toggle("size", s)} label={`فیلتر سایز ${s}`}>
              <span dir="ltr">{s}</span>
            </Chip>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-3 text-xs text-taupe">مرتب‌سازی</legend>
        <div className="flex flex-wrap gap-2 lg:flex-col">
          {sortOptions.map((s) => (
            <Chip key={s} active={(filters.sort ?? "curated") === s} onClick={() => onChange(withFilter(filters, "sort", s === "curated" ? undefined : s))}>
              {sortLabels[s]}
            </Chip>
          ))}
        </div>
      </fieldset>
    </div>
  );
}

export function Catalogue() {
  const { filters, setFilters } = useFilters();
  const [drawer, setDrawer] = useState(false);
  const list = filterProducts(products, filters);
  const activeCount = [filters.cat, filters.color, filters.size].filter(Boolean).length;

  return (
    <section id="pieces" className="bg-ivory py-20 md:py-28">
      <div className="container-lux">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Selected Pieces" title="قطعات منتخب" text="همهٔ قطعات مدنا در یک نگاه؛ با دسته، رنگ و سایز دلخواه فیلتر کنید." />
          <Reveal variant="fade" className="flex items-center gap-4 text-sm text-taupe">
            <span aria-live="polite">{faNum(list.length)} قطعه</span>
            {activeCount > 0 && (
              <button type="button" onClick={() => setFilters(filters.sort ? { sort: filters.sort } : {})} className="inline-flex cursor-pointer items-center gap-1 text-mocha hover:text-espresso">
                <X className="size-3.5" />
                حذف فیلترها
              </button>
            )}
            <button type="button" onClick={() => setDrawer(true)} className={cn(btn({ variant: "outline", size: "sm" }), "lg:hidden")}>
              <SlidersHorizontal className="size-4" strokeWidth={1.5} />
              فیلترها{activeCount > 0 ? ` (${faNum(activeCount)})` : ""}
            </button>
          </Reveal>
        </div>

        <Reveal className="mt-10 hidden border-y border-sand/50 py-7 lg:block">
          <FilterControls filters={filters} onChange={setFilters} />
        </Reveal>

        {list.length === 0 ? (
          <div className="enter-fade mt-16 border border-dashed border-sand py-16 text-center">
            <p className="text-lg text-espresso">قطعه‌ای با این ترکیب پیدا نشد.</p>
            <p className="mt-2 text-sm text-taupe">یکی از فیلترها را بردارید تا گزینه‌های بیشتری ببینید.</p>
            <button type="button" onClick={() => setFilters({})} className={cn(btn({ variant: "outline", size: "sm" }), "mt-6")}>
              نمایش همه قطعات
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
            {list.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        )}
      </div>

      <Sheet open={drawer} onOpenChange={setDrawer}>
        <SheetContent side="bottom" className="max-h-[86svh] overflow-y-auto bg-ivory">
          <SheetHeader>
            <SheetTitle>فیلتر و مرتب‌سازی</SheetTitle>
            <SheetDescription>{faNum(list.length)} قطعه با انتخاب فعلی</SheetDescription>
          </SheetHeader>
          <div className="mt-6">
            <FilterControls filters={filters} onChange={setFilters} />
          </div>
          <button type="button" onClick={() => setDrawer(false)} className={cn(btn({ variant: "dark" }), "mt-8 w-full")}>
            نمایش {faNum(list.length)} قطعه
          </button>
        </SheetContent>
      </Sheet>
    </section>
  );
}

/* ===== 11 — Accessories edit ===== */
export function AccessoriesEdit() {
  const { setFilters } = useFilters();
  const { openQuickView } = useShop();
  const bag = getProduct("bag-mocha");
  const shoes = getProduct("boots-espresso");
  return (
    <section id="accessories" className="bg-paper py-20 md:py-28">
      <div className="container-lux">
        <SectionHeading align="center" eyebrow="The Accessories Edit" title="جزئیاتی که استایل را کامل می‌کنند" text="کیف، کفش، شال و زیورآلات؛ هم‌رنگ و هم‌زبان با لباس‌های مدنا." />
        <div className="mt-12 grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-12">
          <Reveal variant="mask" className="group relative overflow-hidden md:col-span-7 md:h-80">
            <img src={images.accFlatlay} alt="چیدمان کیف، روسری، کفش و کمربند مدنا" width={1200} height={900} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover transition-transform duration-[1400ms] ease-lux group-hover:scale-[1.04] md:aspect-auto md:h-full" />
            <button type="button" onClick={() => setFilters({ cat: "accessory" }, true)} className="absolute bottom-4 start-4 cursor-pointer bg-ivory px-4 py-2 text-sm text-espresso transition-colors duration-300 hover:bg-espresso hover:text-ivory">
              اکسسوری‌ها
            </button>
          </Reveal>
          <Reveal variant="mask" delay={120} className="group relative overflow-hidden md:col-span-5 md:row-span-2">
            <img src={images.accJewel} alt="گوشواره و گردنبند طلایی روی یقهٔ ابریشمی" width={880} height={1100} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover transition-transform duration-[1400ms] ease-lux group-hover:scale-[1.04] md:absolute md:inset-0 md:aspect-auto md:h-full" />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-noir/80 to-transparent p-6 text-ivory">
              <p className="font-latin text-sm italic text-beige/85" dir="ltr" style={{ textAlign: "right" }}>
                Fine details
              </p>
              <p className="mt-1 text-lg">زیورآلات</p>
              <button type="button" onClick={() => openQuickView("earrings-gold")} className="link-line mt-3 inline-flex cursor-pointer items-center gap-2 text-sm">
                <Eye className="size-4" strokeWidth={1.5} />
                مشاهده گوشواره فرم آزاد
              </button>
            </div>
          </Reveal>
          {[bag, shoes].map(
            (p, i) =>
              p && (
                <Reveal key={p.id} variant="scale" delay={200 + i * 120} className={cn("md:h-72", i === 0 ? "md:col-span-4" : "md:col-span-3")}>
                  <button type="button" onClick={() => setFilters({ cat: p.category }, true)} className="group relative block size-full cursor-pointer overflow-hidden bg-beige text-start" aria-label={`نمایش ${categoryLabels[p.category]}`}>
                    <img src={p.image} alt="" width={880} height={1100} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover transition-transform duration-[1400ms] ease-lux group-hover:scale-[1.06] md:aspect-auto md:h-full" />
                    <span className="absolute bottom-4 start-4 bg-ivory px-4 py-2 text-sm text-espresso transition-colors duration-300 group-hover:bg-espresso group-hover:text-ivory">
                      {categoryLabels[p.category]}
                    </span>
                  </button>
                </Reveal>
              ),
          )}
        </div>
      </div>
    </section>
  );
}

/* ===== 12 — Special offers ===== */
export function Offers() {
  const { openQuickView } = useShop();
  const items = products.filter((p) => p.offer);
  const [activeId, setActiveId] = useState(items[0]?.id);
  const [code, setCode] = useState("");
  const [promo, setPromo] = useState<"idle" | "ok" | "bad">("idle");
  const active = items.find((p) => p.id === activeId) ?? items[0];
  if (!active) return null;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const ok = isDemoPromo(code);
    setPromo(ok ? "ok" : "bad");
    toast(ok ? "کد نمایشی شناسایی شد. در این نسخه تخفیفی اعمال نمی‌شود." : "این کد شناخته نشد.");
  };

  return (
    <section id="offers" className="bg-espresso py-20 text-ivory md:py-28">
      <div className="container-lux grid gap-12 grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHeading tone="light" eyebrow="Special Offers" title="پیشنهادهای ویژهٔ فصل" text="منتخبی از قطعات کالکشن برای پیشنهادهای فصلی مدنا. جزئیات هر پیشنهاد هم‌زمان با اعلام رسمی آن نمایش داده می‌شود." />
          <ul className="mt-10 border-t border-ivory/15">
            {items.map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 110} variant="start">
                <button
                  type="button"
                  onMouseEnter={() => setActiveId(p.id)}
                  onFocus={() => setActiveId(p.id)}
                  onClick={() => (activeId === p.id ? openQuickView(p.id) : setActiveId(p.id))}
                  aria-label={`${p.name} — مشاهده سریع`}
                  className={cn(
                    "group flex w-full cursor-pointer items-center gap-5 border-b border-ivory/15 py-5 text-start transition-all duration-500 ease-lux",
                    activeId === p.id ? "ps-3 text-ivory" : "text-ivory/60 hover:text-ivory",
                  )}
                >
                  <span className="text-xs text-bronze">{faNum(i + 1).padStart(2, "۰")}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-lg md:text-xl">{p.name}</span>
                    <span className="block text-xs text-beige/60">{categoryLabels[p.category]}</span>
                  </span>
                  <span className="border border-bronze/60 px-2.5 py-1 text-[11px] text-sand">پیشنهاد ویژه</span>
                  <ArrowLeft className={cn("size-4 transition-all duration-500 ease-lux", activeId === p.id ? "opacity-100" : "translate-x-2 opacity-0")} strokeWidth={1.5} />
                </button>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={300} className="mt-10 border border-ivory/15 p-5 md:p-6">
            <p className="text-sm text-beige/90">کد تخفیف دارید؟</p>
            <p className="mt-1 text-xs leading-6 text-beige/60">
              نمونهٔ نمایشی؛ برای دیدن رفتار فرم، کد <span className="font-latin tracking-widest text-sand" dir="ltr">{DEMO_PROMO_CODE}</span> را امتحان کنید.
            </p>
            <form onSubmit={submit} className="mt-4 flex gap-2" noValidate>
              <label htmlFor="promo" className="sr-only">
                کد تخفیف
              </label>
              <input
                id="promo"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setPromo("idle");
                }}
                dir="ltr"
                placeholder="CODE"
                autoComplete="off"
                aria-invalid={promo === "bad"}
                className={cn(
                  "h-12 min-w-0 flex-1 border bg-transparent px-4 text-sm tracking-widest text-ivory placeholder:text-ivory/30 focus:border-sand focus:outline-hidden",
                  promo === "bad" ? "field-shake border-destructive" : "border-ivory/25",
                )}
              />
              <button type="submit" className={btn({ variant: "light" })}>
                بررسی کد
              </button>
            </form>
            <p role="status" className="mt-3 min-h-6 text-xs leading-6">
              {promo === "ok" && (
                <span className="enter-fade inline-flex items-center gap-2 text-sand">
                  <Check className="size-3.5" />
                  کد نمایشی شناسایی شد؛ این نسخه فقط رابط را نشان می‌دهد و تخفیفی اعمال نمی‌کند.
                </span>
              )}
              {promo === "bad" && <span className="enter-fade text-beige/80">این کد شناخته نشد. املای کد را بررسی کنید.</span>}
            </p>
          </Reveal>
        </div>

        <Reveal variant="mask" className="relative overflow-hidden bg-beige lg:col-span-5 lg:col-start-8">
          <img
            key={active.id}
            src={active.image}
            alt={active.name}
            width={880}
            height={1100}
            loading="lazy"
            decoding="async"
            className="enter-image aspect-[4/5] size-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-ivory/95 px-5 py-4 text-espresso backdrop-blur-sm">
            <p className="min-w-0 truncate text-sm">{active.description}</p>
            <button type="button" onClick={() => openQuickView(active.id)} className={cn(btn({ variant: "dark", size: "sm" }), "shrink-0")}>
              مشاهده
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
