/* eslint-disable @next/next/no-img-element -- تصاویر نمونه قالب‌ها اندازه ثابت دارند */
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpLeft, Boxes, ChevronDown, KeyRound, LayoutDashboard, ShieldCheck, Tag, Truck, UserRound } from "lucide-react";
import { faqs, plans, steps } from "@/lib/site/content";
import type { ShowcaseTheme } from "@/lib/site/showcase";
import { cn } from "@/lib/utils";
import { Check, Marked, Pill, SectionHeading } from "./ui";

/** یک ردیف قابلیت: نمونه زنده روی زمینه رنگی کنار توضیح و فهرست نکته‌ها */
export function FeatureRow({ index, eyebrow, title, text, points, tone, reverse, children }: { index: string; eyebrow: string; title: string; text: string; points: string[]; tone: string; reverse?: boolean; children: ReactNode }) {
  return (
    <div className="grid overflow-hidden rounded-[32px] border border-v-line bg-white md:grid-cols-2">
      <div className={cn("flex min-h-[420px] items-center justify-center p-6 md:p-10", tone, reverse && "md:order-last")}>{children}</div>
      <div className="flex flex-col justify-center gap-5 p-7 md:p-12">
        <span className="self-start rounded-full bg-v-sand px-3.5 py-1.5 text-xs font-bold">
          {index} · {eyebrow}
        </span>
        <h3 className="text-2xl leading-snug font-black text-balance md:text-[1.9rem] md:leading-[1.4]">{title}</h3>
        <p className="leading-8 text-v-muted">{text}</p>
        <ul className="flex flex-col gap-3">
          {points.map((point) => (
            <li key={point} className="flex items-start gap-3 text-[15px] font-medium">
              <Check className="mt-0.5" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const tools = [
  { icon: Boxes, title: "انبارداری", text: "چند انبار، موجودی هر تنوع و دفتر ورود و خروج", tone: "bg-v-sky" },
  { icon: Tag, title: "کد تخفیف", text: "درصدی یا مبلغی، با سقف، حداقل خرید و انقضا", tone: "bg-v-lime" },
  { icon: Truck, title: "روش‌های ارسال", text: "هزینه ثابت، ارسال رایگان و محدوده شهرها", tone: "bg-[#ffe1cc]" },
  { icon: ShieldCheck, title: "نقش و دسترسی", text: "برای هر کارمند فقط بخش‌های لازم پنل", tone: "bg-v-lilac-soft" },
  { icon: KeyRound, title: "ورود با موبایل", text: "کد یک‌بارمصرف برای مشتری و فروشنده", tone: "bg-v-lime" },
  { icon: UserRound, title: "حساب مشتری", text: "تاریخچه سفارش، نشانی‌ها و پیگیری", tone: "bg-v-sky" },
  { icon: LayoutDashboard, title: "داشبورد فروش", text: "فروش روز و ماه، پرفروش‌ها و هشدار موجودی", tone: "bg-v-lilac-soft" },
  { icon: ArrowUpLeft, title: "سفارش دستی", text: "ثبت سفارش تلفنی با قیمت و موجودی واقعی", tone: "bg-[#ffe1cc]" },
];

export function ToolsGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
      <SectionHeading title="و ابزارهای دیگر، همه داخل همان پنل" text="چیزی برای نصب یا خرید جداگانه نیست؛ همه این‌ها از روز اول فعال است." />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tools.map(({ icon: Icon, title, text, tone }) => (
          <li key={title} className="flex flex-col gap-3 rounded-3xl border border-v-line p-6 transition-colors hover:border-v-ink/30">
            <span className={cn("grid size-12 place-items-center rounded-2xl", tone)}>
              <Icon className="size-6" strokeWidth={1.8} />
            </span>
            <strong className="text-lg">{title}</strong>
            <span className="text-sm leading-7 text-v-muted">{text}</span>
          </li>
        ))}
      </ul>
      <div className="mt-10 flex justify-center">
        <Pill href="/features" variant="outline">
          فهرست کامل قابلیت‌ها
          <ArrowLeft className="size-4" />
        </Pill>
      </div>
    </section>
  );
}

export function Templates({ themes }: { themes: ShowcaseTheme[] }) {
  return (
    <section id="templates" className="scroll-mt-24 bg-v-sand py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading eyebrow="قالب‌های آماده" title="برای هر نوع فروشگاه، قالبی که مخصوص همان ساخته شده" text="هر قالب فقط یک رنگ متفاوت نیست؛ هدر، کارت محصول، صفحه دسته و سبد خریدش برای همان صنف طراحی شده است. دموی زنده را باز کنید." />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {themes.map((theme) => (
            <li key={theme.id} className="group flex flex-col overflow-hidden rounded-3xl bg-white">
              <Link href={theme.demoHref} target="_blank" className="grid h-48 grid-cols-3 gap-0.5 overflow-hidden" style={{ background: theme.page }} aria-label={`دموی زنده قالب ${theme.name}`}>
                {theme.images.map((src) => (
                  <img key={src} src={src} alt="" loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
                ))}
              </Link>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <div className="flex items-center justify-between gap-3">
                  <strong className="text-xl">{theme.name}</strong>
                  <span className="flex items-center gap-2 rounded-full bg-v-sand px-3 py-1 text-xs font-bold">
                    <span className="size-2.5 rounded-full" style={{ background: theme.brand }} />
                    {theme.storeType}
                  </span>
                </div>
                <p className="flex-1 text-sm leading-7 text-v-muted">{theme.description}</p>
                <div className="flex flex-wrap gap-2">
                  <Pill href={theme.demoHref} target="_blank" variant="outline" size="sm">
                    دموی زنده
                    <ArrowUpLeft className="size-4" />
                  </Pill>
                  <Pill href={`/start?theme=${theme.id}`} size="sm">
                    شروع با این قالب
                  </Pill>
                </div>
              </div>
            </li>
          ))}
          <li className="flex flex-col justify-center gap-4 rounded-3xl bg-v-ink p-8 text-white">
            <strong className="text-2xl leading-snug">قالب را هر وقت خواستید عوض کنید</strong>
            <p className="text-sm leading-7 text-white/70">محصولات، سفارش‌ها و مشتری‌ها سر جایشان می‌مانند؛ فقط ظاهر فروشگاه تغییر می‌کند.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}

export function Steps() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
      <SectionHeading title={<>در سه قدم، <Marked>آماده فروش</Marked></>} />
      <ol className="mt-14 grid gap-4 md:grid-cols-3">
        {steps.map((step, i) => (
          <li key={step.title} className="flex flex-col items-center gap-4 rounded-3xl bg-v-sand p-8 text-center">
            <span className="grid size-12 place-items-center rounded-full border-2 border-v-ink text-lg font-black">{new Intl.NumberFormat("fa-IR").format(i + 1)}</span>
            <strong className="text-xl">{step.title}</strong>
            <p className="text-sm leading-7 text-v-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function PlanCards({ compact }: { compact?: boolean }) {
  return (
    <ul className="grid gap-4 lg:grid-cols-3">
      {plans.map((plan) => (
        <li key={plan.key} className={cn("relative flex flex-col gap-5 rounded-3xl p-7", plan.highlighted ? "bg-v-ink text-white" : plan.key === "max" ? "bg-v-lilac-soft" : "border border-v-line bg-white")}>
          {plan.highlighted ? <span className="absolute -top-3 right-7 rounded-full bg-v-lime px-3 py-1 text-xs font-black text-v-ink">به‌زودی</span> : null}
          <strong className="text-xl">{plan.name}</strong>
          <span className="text-3xl font-black">{plan.price ?? <span className="text-xl opacity-80">قیمت به‌زودی اعلام می‌شود</span>}</span>
          <p className={cn("text-sm leading-7", plan.highlighted ? "text-white/75" : "text-v-muted")}>{plan.summary}</p>
          {!compact ? (
            <ul className="flex flex-col gap-2.5 text-sm">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <Check className="mt-0.5" />
                  {feature}
                </li>
              ))}
            </ul>
          ) : null}
          <Pill href={plan.cta.href} variant={plan.highlighted ? "blue" : plan.key === "free" ? "orange" : "outline"} className="mt-auto">
            {plan.cta.label}
          </Pill>
        </li>
      ))}
    </ul>
  );
}

export function Faq() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 md:px-8">
      <SectionHeading title="سوال‌های پرتکرار" />
      <div className="mt-10 flex flex-col gap-3">
        {faqs.map((item) => (
          <details key={item.q} className="group rounded-2xl border border-v-line bg-white open:border-v-ink/30">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-[15px] font-bold [&::-webkit-details-marker]:hidden">
              {item.q}
              <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <p className="px-5 pb-5 text-sm leading-8 text-v-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

const closing = [
  { value: "۵", label: "قالب آماده برای صنف‌های مختلف" },
  { value: "+۴۰", label: "بلاک آماده در صفحه‌ساز" },
  { value: "۱", label: "پنل فارسی برای همه کارها" },
  { value: "۰", label: "تومان برای شروع" },
];

export function ClosingCta() {
  return (
    <section className="px-4 pb-20 md:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[36px] bg-v-ink px-6 py-14 text-white md:px-14 md:py-20">
        <span aria-hidden className="pointer-events-none absolute -top-24 -left-24 size-80 rounded-full border border-white/10" />
        <span aria-hidden className="pointer-events-none absolute -top-10 -left-10 size-52 rounded-full border border-white/10" />
        <h2 className="relative max-w-2xl text-3xl leading-snug font-black text-balance md:text-5xl md:leading-[1.35]">
          امروز فروشگاهتان را بسازید؛ <span className="text-v-lime">فردا</span> اولین سفارش را بگیرید
        </h2>
        <ul className="relative mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {closing.map((item) => (
            <li key={item.label} className="flex flex-col gap-2 rounded-2xl border border-white/15 p-5">
              <strong className="text-4xl font-black text-v-lime">{item.value}</strong>
              <span className="text-sm text-white/75">{item.label}</span>
            </li>
          ))}
        </ul>
        <div className="relative mt-10 flex flex-wrap gap-3">
          <Pill href="/start" size="lg" shine>
            رایگان شروع کنید
            <ArrowLeft className="size-5" />
          </Pill>
          <Pill href="/contact" variant="orange" size="lg" className="bg-transparent text-white hover:bg-white/10">
            درخواست مشاوره
          </Pill>
        </div>
      </div>
    </section>
  );
}
