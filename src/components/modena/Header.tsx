import { Heart, Menu, Search, ShoppingBag } from "lucide-react";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { faNum } from "@/lib/shop";
import { cn } from "@/lib/utils";
import { useShop } from "@/store/shop";

import { Logo } from "./ui";

export const navItems = [
  { id: "top", label: "خانه" },
  { id: "collection", label: "کالکشن جدید" },
  { id: "categories", label: "دسته‌بندی‌ها" },
  { id: "looks", label: "ست‌های پیشنهادی" },
  { id: "offers", label: "تخفیفات" },
  { id: "about", label: "درباره مدنا" },
] as const;

export function AnnouncementBar() {
  return (
    <div className="enter-drop bg-mocha text-ivory">
      <p className="container-lux flex h-9 items-center justify-center gap-3 text-center text-[12px] tracking-wide">
        <span>کالکشن پاییز و زمستان مدنا را کشف کنید</span>
        <span className="hidden h-3 w-px bg-ivory/40 sm:block" aria-hidden />
        <span className="font-latin hidden text-[13px] italic sm:block" dir="ltr">
          Autumn / Winter
        </span>
      </p>
    </div>
  );
}

function useActiveSection() {
  const [active, setActive] = useState<string>("top");
  useEffect(() => {
    const els = navItems.map((n) => document.getElementById(n.id)).filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

function IconButton({ label, count, onClick, children }: { label: string; count?: number; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={count ? `${label} (${faNum(count)})` : label}
      className="relative grid size-9 cursor-pointer place-items-center rounded-full sm:size-10 transition-all duration-300 ease-lux hover:-translate-y-0.5 hover:bg-current/10"
    >
      {children}
      {count ? (
        <span key={count} className="enter-float absolute -top-0.5 end-0 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-bronze px-1 text-[10px] font-medium leading-none text-noir">
          {faNum(count)}
        </span>
      ) : null}
    </button>
  );
}

export function Header() {
  const { openPanel, panel, cartCount, wishlist } = useShop();
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-[background-color,color,box-shadow] duration-500 ease-lux",
        scrolled ? "bg-ivory/92 text-espresso shadow-soft backdrop-blur-md" : "bg-noir text-ivory",
      )}
    >
      <div className="container-lux flex h-16 items-center justify-between gap-2 sm:gap-4 md:h-[72px]">
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="باز کردن منو"
            onClick={() => openPanel("menu")}
            className="-ms-2 grid size-9 cursor-pointer place-items-center sm:size-10 lg:hidden"
          >
            <Menu className="size-5" strokeWidth={1.5} />
          </button>
          <a href="#top" aria-label="مدنا — بازگشت به ابتدای صفحه" className="enter-fade">
            <Logo />
          </a>
        </div>

        <nav aria-label="ناوبری اصلی" className="enter-fade hidden lg:block" style={{ "--d": "150ms" } as CSSProperties}>
          <ul className="flex items-center gap-8 text-[13.5px]">
            {navItems.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  data-active={active === n.id}
                  aria-current={active === n.id ? "location" : undefined}
                  className="link-line py-2 opacity-80 transition-opacity duration-300 hover:opacity-100 data-[active=true]:opacity-100"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="enter-fade flex items-center gap-0.5" style={{ "--d": "250ms" } as CSSProperties}>
          <IconButton label="جستجو" onClick={() => openPanel("search")}>
            <Search className="size-[19px]" strokeWidth={1.5} />
          </IconButton>
          <IconButton label="علاقه‌مندی‌ها" count={wishlist.length} onClick={() => openPanel("wishlist")}>
            <Heart className="size-[19px]" strokeWidth={1.5} />
          </IconButton>
          <IconButton label="سبد خرید" count={cartCount} onClick={() => openPanel("cart")}>
            <ShoppingBag className="size-[19px]" strokeWidth={1.5} />
          </IconButton>
        </div>
      </div>

      <Sheet open={panel === "menu"} onOpenChange={(o) => openPanel(o ? "menu" : null)}>
        <SheetContent side="right" className="w-[86%] border-0 bg-noir p-0 text-ivory sm:max-w-sm">
          <SheetHeader className="border-b border-ivory/10 px-6 py-5">
            <SheetTitle className="text-ivory">
              <Logo withPersian />
            </SheetTitle>
            <SheetDescription className="sr-only">منوی ناوبری سایت</SheetDescription>
          </SheetHeader>
          <nav aria-label="ناوبری موبایل" className="px-6 py-6">
            <ul className="space-y-1">
              {navItems.map((n, i) => (
                <li key={n.id} className="enter-up" style={{ "--d": `${120 + i * 70}ms` } as CSSProperties}>
                  <a
                    href={`#${n.id}`}
                    onClick={() => openPanel(null)}
                    className="flex items-center justify-between border-b border-ivory/10 py-4 text-lg font-light"
                  >
                    {n.label}
                    <span className="font-latin text-sm text-sand" dir="ltr">
                      0{i + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="enter-fade mt-10 text-sm leading-7 text-beige/70" style={{ "--d": "700ms" } as CSSProperties}>
              مدنا؛ اصالت در هر انتخاب
            </p>
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}
