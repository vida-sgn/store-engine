import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** نشان ویترینو: مربع آبی گرد با قاب ویترین */
export function Logo({ className, light }: { className?: string; light?: boolean }) {
  return (
    <span className={cn("flex items-center gap-2 text-xl font-black", light ? "text-white" : "text-v-ink", className)}>
      <span aria-hidden className="grid size-8 place-items-center rounded-[10px] bg-v-blue">
        <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="3.5" />
          <circle cx="12" cy="12" r="2.6" />
        </svg>
      </span>
      ویترینو
    </span>
  );
}

type PillVariant = "blue" | "outline" | "orange" | "dark" | "light";

const pillStyles: Record<PillVariant, string> = {
  blue: "bg-v-blue text-white hover:bg-v-blue-deep",
  outline: "border border-v-ink/15 bg-white text-v-ink hover:bg-v-sand",
  orange: "border-2 border-v-orange bg-white text-v-ink hover:bg-v-sand",
  dark: "bg-v-ink text-white hover:bg-[#1f1f1f]",
  light: "bg-white text-v-ink hover:bg-v-sand",
};

/** دکمه کپسولی سایت؛ لینک داخلی است مگر اینکه as="button" داده شود */
export function Pill({
  href,
  variant = "blue",
  size = "md",
  shine,
  className,
  children,
  ...props
}: { href: string; variant?: PillVariant; size?: "sm" | "md" | "lg"; shine?: boolean; children: ReactNode } & Omit<ComponentProps<typeof Link>, "href">) {
  return (
    <Link
      href={href}
      className={cn(
        "v-pill inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap",
        size === "sm" ? "h-10 px-4 text-sm" : size === "lg" ? "h-14 px-7 text-base" : "h-12 px-6 text-[15px]",
        pillStyles[variant],
        shine && "v-cta",
        className
      )}
      {...props}
    >
      {children}
    </Link>
  );
}

export function Check({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={cn("size-5 shrink-0", className)}>
      <rect width="20" height="20" rx="6" className="fill-v-sky" />
      <path d="m5.8 10.4 2.7 2.7 5.7-6" fill="none" stroke="#2c52e0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** خط دست‌کشیده نارنجی زیر کلمه برجسته تیترها */
export function Squiggle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden className={cn("absolute inset-x-0 -bottom-2 h-3 w-full", className)}>
      <path d="M3 9c28-7 52 5 80-1s58-6 114 1" fill="none" stroke="#ff6808" strokeWidth="4" strokeLinecap="round" pathLength="100" className="v-draw" />
    </svg>
  );
}

/** تیتر بخش با برچسب کوچک بالایش */
export function SectionHeading({ eyebrow, title, text, className }: { eyebrow?: string; title: ReactNode; text?: string; className?: string }) {
  return (
    <div className={cn("mx-auto flex max-w-2xl flex-col items-center gap-4 text-center", className)}>
      {eyebrow ? <span className="rounded-full bg-v-sand px-4 py-1.5 text-sm font-bold text-v-ink">{eyebrow}</span> : null}
      <h2 className="text-3xl leading-snug font-black text-balance text-v-ink md:text-[2.6rem] md:leading-[1.35]">{title}</h2>
      {text ? <p className="text-base leading-8 text-v-muted">{text}</p> : null}
    </div>
  );
}

export function Marked({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <Squiggle />
    </span>
  );
}
