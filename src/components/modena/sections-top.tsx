import { ArrowLeft } from "lucide-react";
import type { CSSProperties } from "react";

import { categoryCards, getProduct, images, products } from "@/data/modena";
import { useShop } from "@/store/shop";

import { ProductCard } from "./ProductCard";
import { btn, Reveal, SectionHeading } from "./ui";
import { useFilters } from "./use-filters";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/* ===== 03 — Hero: the signature look ===== */
export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-noir text-ivory">
      <div className="container-lux relative grid grid-cols-1 min-h-[calc(100svh-6.25rem)] lg:min-h-[min(calc(100svh-6.75rem),860px)] lg:grid-cols-[1.05fr_1fr]">
        {/* Photograph: full-bleed behind the text on phones, its own column on desktop */}
        <div className="absolute inset-0 -mx-5 lg:relative lg:inset-auto lg:order-2 lg:mx-0">
          <img
            src={images.hero}
            alt="مدل با کت‌وشلوار آیوری مدنا در استودیوی تیره"
            width={1104}
            height={1472}
            fetchPriority="high"
            decoding="async"
            className="enter-image size-full object-cover object-[50%_12%] lg:hero-mask"
          />
          <div className="absolute inset-0 bg-linear-to-t from-noir via-noir/55 to-noir/10 lg:hidden" aria-hidden />
        </div>

        <div className="relative z-10 flex flex-col justify-end pb-28 pt-[40svh] lg:order-1 lg:justify-center lg:py-20 lg:pe-10">
          <p className="enter-fade eyebrow flex items-center gap-4 text-sand" style={d(350)}>
            <span className="enter-line h-px w-12 bg-bronze" style={d(500)} aria-hidden />
            <span dir="ltr">The Signature Look</span>
          </p>
          <h1 className="enter-up mt-6 text-[2.6rem] font-light leading-[1.35] sm:text-6xl sm:leading-[1.3] xl:text-7xl xl:leading-[1.3]" style={d(500)}>
            زیبایی
            <br />
            در <span className="font-medium text-beige">جزئیات</span> است
          </h1>
          <p className="enter-up mt-6 max-w-md text-[15px] leading-8 text-beige/85" style={d(680)}>
            انتخابی فراتر از پوشش؛ تجربه‌ای از اصالت، ظرافت و هماهنگی.
          </p>
          <div className="enter-up mt-9 flex flex-wrap gap-3" style={d(860)}>
            <a href="#collection" className={btn({ variant: "light" })}>
              مشاهده کالکشن
              <ArrowLeft className="size-4" strokeWidth={1.5} />
            </a>
            <a href="#looks" className={btn({ variant: "outlineLight" })}>
              کشف استایل مدنا
            </a>
          </div>
          <dl className="enter-fade mt-12 hidden grid-cols-3 gap-6 border-t border-ivory/15 pt-6 text-sm lg:grid" style={d(1100)}>
            {[
              ["۰۱", "مانتو و پالتو"],
              ["۰۲", "شال، کیف و کفش"],
              ["۰۳", "ست‌های هماهنگ"],
            ].map(([n, t]) => (
              <div key={n}>
                <dt className="text-xs text-bronze">{n}</dt>
                <dd className="mt-1 font-light text-beige/90">{t}</dd>
              </div>
            ))}
          </dl>
        </div>

        <p
          className="enter-fade font-latin pointer-events-none absolute bottom-10 left-0 hidden origin-bottom-left -rotate-90 translate-x-4 text-xs tracking-[0.5em] text-sand/70 xl:block"
          style={d(1300)}
          dir="ltr"
          aria-hidden
        >
          AUTUMN — WINTER COLLECTION
        </p>
      </div>
    </section>
  );
}

/* ===== 04 — Brand philosophy ===== */
export function Philosophy() {
  return (
    <section id="philosophy" className="bg-ivory py-20 md:py-28">
      <div className="container-lux grid items-center gap-12 grid-cols-1 md:grid-cols-12 md:gap-10">
        <div className="relative md:col-span-5">
          <div className="absolute -bottom-4 -start-4 h-2/3 w-2/3 border border-bronze/50" aria-hidden />
          <Reveal variant="mask" className="relative overflow-hidden">
            <img
              src={images.philosophy}
              alt="جزئیات یقهٔ پالتوی کمل و شال کرم"
              width={880}
              height={1100}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover transition-transform duration-[1600ms] ease-lux hover:scale-[1.04]"
            />
          </Reveal>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <Reveal variant="fade" className="eyebrow flex items-center gap-4 text-mocha">
            <span className="h-px w-10 bg-bronze" aria-hidden />
            <span dir="ltr">Philosophy</span>
          </Reveal>
          <Reveal as="blockquote" delay={100} className="mt-6 text-3xl font-light leading-[1.7] text-espresso md:text-[2.6rem] md:leading-[1.65]">
            «زیبایی در هماهنگی جزئیات شکل می‌گیرد.»
          </Reveal>
          <Reveal as="p" delay={200} className="mt-6 max-w-xl text-[15px] leading-8 text-taupe">
            مدنا یک برند مستقل پوشاک زنانه در تهران است. هر قطعه با نگاهی مدرن و کلاسیک طراحی می‌شود تا در کنار دیگر
            قطعات بنشیند؛ از مانتو و پالتو تا شال، کیف، کفش و اکسسوری.
          </Reveal>
          <ul className="mt-10 grid grid-cols-3 gap-4 border-t border-sand/50 pt-8">
            {[
              ["۰۱", "کیفیت"],
              ["۰۲", "اصالت"],
              ["۰۳", "ظرافت"],
            ].map(([n, t], i) => (
              <Reveal as="li" key={n} delay={260 + i * 110}>
                <span className="text-xs text-bronze">{n}</span>
                <p className="mt-1 text-lg text-espresso">{t}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ===== 05 — Shop by category ===== */
export function Categories() {
  const { setFilters } = useFilters();
  return (
    <section id="categories" className="bg-beige/55 py-20 md:py-28">
      <div className="container-lux">
        <SectionHeading eyebrow="Categories" title="خرید بر اساس دسته‌بندی" text="هر دسته را جداگانه ببینید یا آن‌ها را در یک ست کنار هم بنشانید." />
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5 lg:gap-5">
          {categoryCards.map((c, i) => (
            <Reveal
              as="li"
              key={c.id}
              variant="scale"
              delay={i * 90}
              className={i === 4 ? "col-span-2 lg:col-span-1" : i % 2 === 1 ? "lg:mt-10" : undefined}
            >
              <button
                type="button"
                onClick={() => setFilters({ cat: c.id }, true)}
                aria-label={`نمایش محصولات ${c.title}`}
                className="group relative block w-full cursor-pointer overflow-hidden text-start"
              >
                <img
                  src={c.image}
                  alt=""
                  width={880}
                  height={1173}
                  loading="lazy"
                  decoding="async"
                  className={`w-full object-cover transition-transform duration-[1400ms] ease-lux group-hover:scale-[1.07] ${i === 4 ? "aspect-[16/10] lg:aspect-[3/4]" : "aspect-[3/4]"}`}
                />
                <span className="absolute inset-0 bg-linear-to-t from-noir/75 via-noir/10 to-transparent transition-opacity duration-700 group-hover:opacity-80" aria-hidden />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-ivory">
                  <span>
                    <span className="font-latin block text-xs italic text-beige/80" dir="ltr">
                      {c.latin}
                    </span>
                    <span className="mt-0.5 block text-base font-medium">{c.title}</span>
                  </span>
                  <span className="grid size-8 place-items-center rounded-full border border-ivory/40 transition-all duration-500 ease-lux group-hover:-translate-x-1 group-hover:bg-ivory group-hover:text-espresso">
                    <ArrowLeft className="size-3.5" strokeWidth={1.5} />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ===== 06 — Autumn / Winter collection ===== */
export function Collection() {
  const { openQuickView } = useShop();
  const picks = ["mantle-mocha", "shawl-cashmere", "boots-espresso"].map(getProduct).filter((p) => p !== undefined);
  return (
    <section id="collection" className="relative overflow-hidden bg-mocha-deep py-20 text-ivory md:py-28">
      <p className="font-latin pointer-events-none absolute -top-6 start-0 select-none whitespace-nowrap text-[22vw] leading-none text-ivory/[0.04] lg:text-[13rem]" dir="ltr" aria-hidden>
        Autumn Winter
      </p>
      <div className="container-lux relative grid items-center gap-10 grid-cols-1 lg:grid-cols-12">
        <Reveal variant="mask-side" className="overflow-hidden lg:col-span-7">
          <img
            src={images.campaign}
            alt="مدل با پالتوی کمل مدنا در رواق سنگی"
            width={1536}
            height={1024}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-cover object-left md:aspect-[3/2]"
          />
        </Reveal>
        <div className="lg:col-span-5 lg:ps-6">
          <Reveal variant="fade" className="font-latin text-2xl italic text-sand" dir="ltr" style={{ textAlign: "right" }}>
            Autumn / Winter
          </Reveal>
          <Reveal as="h2" delay={100} className="mt-3 text-3xl font-medium leading-snug md:text-[2.6rem] md:leading-snug">
            کالکشن پاییز و زمستان
          </Reveal>
          <Reveal as="p" delay={200} className="mt-5 text-[15px] leading-8 text-beige/85">
            لایه‌های گرم در طیف بژ، کمل و موکا. پالتوهای راسته، بافت‌های نرم و اکسسوری‌هایی که برای کنار هم بودن
            طراحی شده‌اند.
          </Reveal>
          <ul className="mt-8 grid grid-cols-3 gap-3">
            {picks.map((p, i) => (
              <Reveal as="li" key={p.id} delay={280 + i * 110}>
                <button type="button" onClick={() => openQuickView(p.id)} className="group block w-full cursor-pointer text-start" aria-label={`مشاهده سریع ${p.name}`}>
                  <span className="block overflow-hidden bg-beige">
                    <img src={p.image} alt="" width={880} height={1100} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-lux group-hover:scale-[1.06]" />
                  </span>
                  <span className="mt-2 block text-xs leading-6 text-beige/90">{p.name}</span>
                </button>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={600} className="mt-9">
            <a href="#new" className={btn({ variant: "light" })}>
              تازه‌های کالکشن
              <ArrowLeft className="size-4" strokeWidth={1.5} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ===== 07 — New arrivals ===== */
export function NewArrivals() {
  const items = products.filter((p) => p.isNew).sort((a, b) => a.order - b.order);
  return (
    <section id="new" className="bg-ivory py-20 md:py-28">
      <div className="container-lux">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="New Arrivals" title="تازه‌های مدنا" text="جدیدترین قطعات کالکشن؛ رنگ و سایز را همین‌جا انتخاب کنید." />
          <Reveal variant="fade">
            <a href="#pieces" className="link-line text-sm text-mocha">
              مشاهده همه قطعات
            </a>
          </Reveal>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {items.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
