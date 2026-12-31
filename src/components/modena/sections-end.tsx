import { ArrowLeft, Check, PenLine, Star } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { categoryCards, images, reviews } from "@/data/modena";
import { isValidEmail } from "@/lib/shop";
import { cn } from "@/lib/utils";
import { useShop } from "@/store/shop";

import { navItems } from "./Header";
import { btn, Logo, Reveal, SectionHeading } from "./ui";
import { useFilters } from "./use-filters";

/* ===== 13 — About ===== */
const pillars = [
  ["طراحی مستقل", "قطعات مدنا در خود برند طراحی و تولید می‌شوند."],
  ["کیفیت", "انتخاب پارچه و دوخت با دقت و حوصله."],
  ["توجه به جزئیات", "از دکمه و آستر تا فرم یقه و سرآستین."],
  ["استایل کامل", "لباس، کیف، کفش و شال در یک زبان مشترک."],
] as const;

export function About() {
  return (
    <section id="about" className="bg-ivory py-20 md:py-28">
      <div className="container-lux grid items-center gap-12 grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHeading eyebrow="About Modena" title="درباره مدنا" text="مدنا یک برند مستقل پوشاک زنانه در تهران است که محصولاتش را خود طراحی و تولید می‌کند و به مشتریان در سراسر ایران عرضه می‌شود. نگاه ما ساده است: لباسی که خوب دوخته شده باشد و با قطعات دیگر هماهنگ شود." />
          <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {pillars.map(([t, x], i) => (
              <Reveal as="li" key={t} delay={i * 100} className="border-t border-sand/60 pt-4">
                <p className="text-base font-medium text-espresso">{t}</p>
                <p className="mt-1 text-sm leading-7 text-taupe">{x}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={400} className="mt-10 text-lg font-light text-mocha">
            «مدنا؛ اصالت در هر انتخاب»
          </Reveal>
        </div>
        <Reveal variant="mask-side" className="overflow-hidden lg:col-span-5 lg:col-start-8">
          <img src={images.about} alt="پارچه‌های پشمی بژ و موکا روی میز کار" width={1200} height={900} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover transition-transform duration-[1600ms] ease-lux hover:scale-[1.04] lg:aspect-[4/5]" />
        </Reveal>
      </div>
    </section>
  );
}

/* ===== 14 — Customer experiences ===== */
export function Experiences() {
  const [rating, setRating] = useState(0);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [preview, setPreview] = useState<{ name: string; text: string; rating: number } | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!rating || text.trim().length < 10) {
      setError(!rating ? "لطفاً امتیاز خود را انتخاب کنید." : "متن تجربه باید دست‌کم ۱۰ نویسه باشد.");
      return;
    }
    setError("");
    setPreview({ name: name.trim() || "شما", text: text.trim(), rating });
    setText("");
    toast("پیش‌نمایش تجربهٔ شما ساخته شد. این فرم نمایشی است و چیزی ارسال یا ذخیره نشد.");
  };

  return (
    <section id="experiences" className="bg-beige/60 py-20 md:py-28">
      <div className="container-lux grid gap-12 grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="Experiences" title="تجربهٔ همراهان مدنا" text="این بخش جای روایت‌های واقعی مشتریان مدناست. تجربهٔ خود را بنویسید تا ببینید چگونه نمایش داده می‌شود." />
          <div className="mt-10 space-y-4">
            {reviews.map((r, i) => (
              <Reveal as="figure" key={r.name + i} delay={i * 100} className="border border-sand/60 bg-ivory p-6">
                <blockquote className="text-[15px] leading-8 text-espresso">{r.text}</blockquote>
                <figcaption className="mt-3 text-sm text-taupe">{r.name}</figcaption>
              </Reveal>
            ))}
            {preview ? (
              <figure key={preview.text} className="enter-up border border-bronze/60 bg-ivory p-6">
                <div className="flex gap-1 text-bronze" aria-label={`امتیاز ${preview.rating} از ۵`}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} className={cn("size-4", n <= preview.rating && "fill-bronze")} strokeWidth={1.5} />
                  ))}
                </div>
                <blockquote className="mt-3 text-[15px] leading-8 text-espresso">{preview.text}</blockquote>
                <figcaption className="mt-3 flex items-center justify-between gap-3 text-sm text-taupe">
                  <span>{preview.name}</span>
                  <span className="text-xs text-mocha">پیش‌نمایش؛ فقط برای شما</span>
                </figcaption>
              </figure>
            ) : (
              reviews.length === 0 && (
                <Reveal delay={200} className="border border-dashed border-sand p-6 text-sm leading-7 text-taupe">
                  <PenLine className="mb-3 size-5 text-bronze" strokeWidth={1.5} />
                  هنوز روایتی منتشر نشده است. نخستین تجربه‌ها پس از دریافت، همین‌جا می‌نشینند.
                </Reveal>
              )
            )}
          </div>
        </div>

        <Reveal variant="end" className="bg-ivory p-6 shadow-soft md:p-10 lg:col-span-6 lg:col-start-7">
          <h3 className="text-xl font-medium text-espresso">تجربهٔ خود را بنویسید</h3>
          <form onSubmit={submit} className="mt-6 space-y-5" noValidate>
            <fieldset>
              <legend className="text-sm text-taupe">امتیاز شما</legend>
              <div className="mt-2 flex gap-1" role="radiogroup" aria-label="امتیاز">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} ستاره`} onClick={() => setRating(n)} className="cursor-pointer p-1 text-bronze transition-transform duration-300 hover:scale-125">
                    <Star className={cn("size-6 transition-colors", n <= rating && "fill-bronze")} strokeWidth={1.25} />
                  </button>
                ))}
              </div>
            </fieldset>
            <div>
              <label htmlFor="exp-name" className="text-sm text-taupe">
                نام (اختیاری)
              </label>
              <input id="exp-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} className="mt-2 h-12 w-full border border-input bg-transparent px-4 text-sm focus:border-mocha focus:outline-hidden" />
            </div>
            <div>
              <label htmlFor="exp-text" className="text-sm text-taupe">
                تجربهٔ شما
              </label>
              <textarea id="exp-text" value={text} onChange={(e) => setText(e.target.value)} rows={4} maxLength={400} aria-invalid={Boolean(error)} className="mt-2 w-full resize-none border border-input bg-transparent px-4 py-3 text-sm leading-7 focus:border-mocha focus:outline-hidden" />
            </div>
            <p role="alert" className={cn("min-h-5 text-xs text-destructive", error && "field-shake")}>
              {error}
            </p>
            <button type="submit" className={btn({ variant: "primary" })}>
              ساخت پیش‌نمایش
            </button>
            <p className="text-xs leading-6 text-taupe">این فرم نمایشی است؛ متن شما جایی ارسال یا ذخیره نمی‌شود.</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

/* ===== 15 — Newsletter ===== */
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "ok" | "bad">("idle");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setState("bad");
      return;
    }
    setState("ok");
    toast("نشانی معتبر است. این فرم نمایشی است و ایمیلی ثبت یا ارسال نشد.");
  };
  return (
    <section id="newsletter" className="relative overflow-hidden bg-mocha-deep py-20 text-ivory md:py-24">
      <p className="font-latin pointer-events-none absolute -bottom-10 end-0 select-none text-[24vw] leading-none text-ivory/[0.04] lg:text-[15rem]" dir="ltr" aria-hidden>
        Journal
      </p>
      <div className="container-lux relative grid items-center gap-10 grid-cols-1 lg:grid-cols-2">
        <SectionHeading tone="light" eyebrow="Newsletter" title="خبرنامهٔ مدنا" text="از کالکشن‌های تازه و ست‌های پیشنهادی باخبر شوید." />
        <Reveal variant="end">
          <form onSubmit={submit} noValidate>
            <label htmlFor="nl-email" className="text-sm text-beige/80">
              نشانی ایمیل
            </label>
            <div key={state} className={cn("mt-3 flex border-b pb-2 transition-colors duration-500", state === "bad" ? "field-shake border-destructive" : "border-ivory/40 focus-within:border-ivory")}>
              <input
                id="nl-email"
                type="email"
                dir="ltr"
                inputMode="email"
                autoComplete="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (state !== "idle") setState("idle");
                }}
                aria-invalid={state === "bad"}
                aria-describedby="nl-msg"
                className="h-12 min-w-0 flex-1 bg-transparent text-base text-ivory placeholder:text-ivory/30 focus:outline-hidden"
              />
              <button type="submit" className="group inline-flex h-12 shrink-0 cursor-pointer items-center gap-2 ps-4 text-sm transition-colors hover:text-sand">
                {state === "ok" ? <Check className="size-4" /> : null}
                {state === "ok" ? "بررسی شد" : "عضویت"}
                <ArrowLeft className="size-4 transition-transform duration-500 ease-lux group-hover:-translate-x-1" strokeWidth={1.5} />
              </button>
            </div>
            <p id="nl-msg" role="status" className="mt-3 min-h-6 text-xs leading-6 text-beige/80">
              {state === "bad" && "لطفاً یک نشانی ایمیل معتبر وارد کنید؛ مثل name@example.com"}
              {state === "ok" && "نشانی شما معتبر است. این نسخه نمایشی است و ایمیل شما جایی ثبت یا ارسال نشد."}
              {state === "idle" && "فرم نمایشی؛ در این نسخه ایمیلی ذخیره نمی‌شود."}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

/* ===== 16 — Social inspiration ===== */
const socialAlts = ["استایل روزانه با پالتوی کمل", "شلوار آیوری و کالج موکا", "شال و کیف روی مبل بوکله", "پالتوی بژ در قاب طاق"];
export function Inspiration() {
  return (
    <section id="inspiration" className="bg-ivory py-20 md:py-28">
      <div className="container-lux">
        <SectionHeading align="center" eyebrow="Inspiration" title="الهام از استایل مدنا" text="قاب‌هایی از حال‌وهوای کالکشن؛ برای ایده گرفتن در استایل روزانه." />
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {images.social.map((src, i) => (
            <Reveal as="li" key={src} variant="scale" delay={i * 100} className={cn("group relative overflow-hidden", i % 2 === 1 && "lg:mt-10")}>
              <img src={src} alt={socialAlts[i] ?? ""} width={880} height={880} loading="lazy" decoding="async" className="aspect-square w-full object-cover transition-transform duration-[1400ms] ease-lux group-hover:scale-[1.08]" />
              <span className="absolute inset-0 grid place-items-center bg-mocha-deep/55 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
                <span className="font-latin text-lg italic tracking-widest text-ivory" dir="ltr">
                  Modena
                </span>
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ===== 17 — Footer ===== */
export function Footer() {
  const { openPanel } = useShop();
  const { setFilters } = useFilters();
  const linkCls = "link-line cursor-pointer text-sm text-beige/75 transition-colors hover:text-ivory";
  return (
    <footer id="contact" data-anchor className="overflow-x-clip bg-noir pb-24 pt-16 text-ivory md:pb-12">
      <div className="container-lux">
        <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Logo withPersian />
            <p className="mt-5 max-w-xs text-sm leading-7 text-beige/70">مدنا؛ اصالت در هر انتخاب. پوشاک و اکسسوری زنانه با نگاهی مدرن و کلاسیک.</p>
            <p className="mt-4 text-xs text-beige/50">تهران، ایران</p>
          </Reveal>
          <Reveal as="nav" delay={100} aria-label="دسترسی سریع" className="lg:col-span-2 lg:col-start-6">
            <p className="text-sm text-sand">دسترسی سریع</p>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className={linkCls}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal as="nav" delay={200} aria-label="دسته‌بندی محصولات" className="lg:col-span-2">
            <p className="text-sm text-sand">دسته‌بندی‌ها</p>
            <ul className="mt-4 space-y-2.5">
              {categoryCards.map((c) => (
                <li key={c.id}>
                  <button type="button" onClick={() => setFilters({ cat: c.id }, true)} className={linkCls}>
                    {c.title}
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={300} className="lg:col-span-3">
            <p className="text-sm text-sand">راهنما و ارتباط</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <button type="button" onClick={() => openPanel("sizeGuide")} className={linkCls}>
                  راهنمای سایز
                </button>
              </li>
              <li>
                <a href="#about" className={linkCls}>
                  درباره مدنا
                </a>
              </li>
              <li>
                <button type="button" onClick={() => openPanel("contact")} className={linkCls}>
                  تماس با ما
                </button>
              </li>
              <li>
                <a href="#newsletter" className={linkCls}>
                  خبرنامه
                </a>
              </li>
            </ul>
          </Reveal>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-ivory/10 pt-6 text-xs text-beige/50">
          <p>
            © مدنا <span className="font-latin tracking-widest" dir="ltr">MODENA</span> — نسخهٔ نمایشی فروشگاه؛ خرید و پرداخت واقعی انجام نمی‌شود.
          </p>
          <ul className="flex gap-5">
            <li>قوانین و مقررات (به‌زودی)</li>
            <li>حریم خصوصی (به‌زودی)</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
