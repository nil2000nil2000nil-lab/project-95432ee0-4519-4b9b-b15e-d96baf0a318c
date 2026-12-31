import { cva } from "class-variance-authority";
import { useEffect, useRef, useState, type CSSProperties, type ElementType, type HTMLAttributes, type ReactNode } from "react";

import { colors, type ColorId } from "@/data/modena";
import { cn } from "@/lib/utils";

/* ---------- Buttons ---------- */
export const btn = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all duration-500 ease-lux active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-mocha text-ivory hover:bg-mocha-deep",
        dark: "bg-espresso text-ivory hover:bg-mocha-deep",
        light: "bg-ivory text-espresso hover:bg-beige",
        outline: "border border-espresso/30 text-espresso hover:border-espresso hover:bg-espresso hover:text-ivory",
        outlineLight: "border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-espresso",
      },
      size: { md: "h-12 px-7", sm: "h-10 px-5 text-[13px]" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

/* ---------- Scroll reveal (one shared observer) ---------- */
type Variant = "up" | "fade" | "start" | "end" | "scale" | "mask" | "mask-side";
const callbacks = new WeakMap<Element, () => void>();
let observer: IntersectionObserver | null = null;
function getObserver() {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        callbacks.get(e.target)?.();
        observer?.unobserve(e.target);
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );
  return observer;
}

type RevealProps = {
  as?: ElementType;
  variant?: Variant;
  /** Delay in ms, used to stagger siblings. */
  delay?: number;
  children?: ReactNode;
} & HTMLAttributes<HTMLElement>;

export function Reveal({ as: Tag = "div", variant = "up", delay = 0, className, style, children, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    callbacks.set(el, () => setShown(true));
    const io = getObserver();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);
  return (
    <Tag
      ref={ref}
      data-variant={variant}
      data-in={shown}
      className={cn("reveal", className)}
      style={{ ...style, "--reveal-delay": `${delay}ms` } as CSSProperties}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* ---------- Wordmark ---------- */
export function Logo({ className, withPersian = false }: { className?: string; withPersian?: boolean }) {
  return (
    <span className={cn("inline-flex items-baseline gap-3", className)} dir="ltr">
      <span className="font-latin text-[1.2rem] font-medium leading-none tracking-[0.3em] sm:text-[1.55rem] sm:tracking-[0.42em]">MODENA</span>
      {withPersian && (
        <span className="border-s border-current/30 ps-3 text-sm font-light leading-none opacity-80" dir="rtl">
          مدنا
        </span>
      )}
    </span>
  );
}

/* ---------- Section heading ---------- */
export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "start",
  tone = "dark",
  className,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "start" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <Reveal variant="fade" className={cn("eyebrow flex items-center gap-4", align === "center" && "justify-center", tone === "dark" ? "text-mocha" : "text-sand")}>
        <span className="h-px w-10 bg-bronze" aria-hidden />
        <span dir="ltr">{eyebrow}</span>
      </Reveal>
      <Reveal as="h2" delay={90} className={cn("mt-4 text-[1.7rem] font-medium leading-snug md:text-4xl md:leading-snug", tone === "dark" ? "text-espresso" : "text-ivory")}>
        {title}
      </Reveal>
      {text && (
        <Reveal as="p" delay={180} className={cn("mt-4 text-[15px] leading-8", tone === "dark" ? "text-taupe" : "text-beige/85")}>
          {text}
        </Reveal>
      )}
    </div>
  );
}

/* ---------- Colour swatches ---------- */
export function Swatches({
  ids,
  value,
  onChange,
  size = "md",
}: {
  ids: ColorId[];
  value: ColorId | undefined;
  onChange: (id: ColorId) => void;
  size?: "sm" | "md";
}) {
  return (
    <div className="flex flex-wrap items-center gap-2" role="radiogroup" aria-label="رنگ">
      {ids.map((id) => {
        const c = colors[id];
        const active = value === id;
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={c.name}
            title={c.name}
            onClick={() => onChange(id)}
            className={cn(
              "relative grid cursor-pointer place-items-center rounded-full transition-all duration-300 ease-lux",
              size === "sm" ? "size-6" : "size-8",
              active ? "ring-1 ring-espresso ring-offset-2 ring-offset-ivory" : "hover:scale-110",
            )}
          >
            {/* Product colour data, not a theme colour */}
            <span className="size-full rounded-full border border-espresso/15" style={{ backgroundColor: c.hex }} />
          </button>
        );
      })}
    </div>
  );
}

export function SizeChips({
  sizes,
  value,
  onChange,
  compact = false,
  label = "سایز",
}: {
  sizes: string[];
  value: string | undefined;
  onChange: (s: string) => void;
  compact?: boolean;
  label?: string;
}) {
  return (
    <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={label}>
      {sizes.map((s) => {
        const active = value === s;
        return (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={`${label} ${s}`}
            onClick={() => onChange(s)}
            className={cn(
              "cursor-pointer border text-xs transition-colors duration-300",
              compact ? "h-7 min-w-7 px-1.5" : "h-10 min-w-10 px-3 text-sm",
              active ? "border-espresso bg-espresso text-ivory" : "border-espresso/20 text-espresso hover:border-espresso",
            )}
          >
            <span dir={/^[0-9A-Z]+$/.test(s) ? "ltr" : undefined}>{s}</span>
          </button>
        );
      })}
    </div>
  );
}
