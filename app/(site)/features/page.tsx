import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { ClosingCta } from "@/components/site/sections";
import { Check, Marked, Pill, SectionHeading } from "@/components/site/ui";
import { featureGroups } from "@/lib/site/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "همه قابلیت‌ها",
  description: "فهرست کامل قابلیت‌های ویترینو: صفحه‌ساز و قالب‌ها، محصول و انبار، سفارش و پرداخت، مشتری و تیم؛ با مشخص بودن آنچه امروز فعال است و آنچه در راه است.",
};

export default function FeaturesPage() {
  const liveCount = featureGroups.flatMap((g) => g.features).filter((f) => f.status === "live").length;

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pt-16 pb-10 md:px-8 md:pt-24">
        <SectionHeading
          eyebrow="همه قابلیت‌ها"
          title={<>هر چه امروز دارید و هر چه <Marked>در راه است</Marked></>}
          text={`${new Intl.NumberFormat("fa-IR").format(liveCount)} قابلیت همین حالا در پنل فعال است. مواردی که هنوز ساخته نشده‌اند با برچسب «به‌زودی» مشخص شده‌اند تا بدانید دقیقاً چه چیزی تحویل می‌گیرید.`}
        />
      </section>

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 pb-20 md:px-8">
        {featureGroups.map((group) => (
          <section key={group.key} aria-labelledby={`group-${group.key}`} className="overflow-hidden rounded-[32px] border border-v-line">
            <header className="flex items-center gap-3 border-b border-v-line bg-v-sand px-6 py-5 md:px-8">
              <span className={cn("size-3.5 rounded-full", group.tone)} />
              <h2 id={`group-${group.key}`} className="text-xl font-black">
                {group.title}
              </h2>
            </header>
            <ul className="grid gap-px bg-v-line sm:grid-cols-2 lg:grid-cols-3">
              {group.features.map((feature) => (
                <li key={feature.title} className={cn("flex flex-col gap-2 bg-white p-6 md:p-7", feature.status === "soon" && "bg-[#fbfaf8]")}>
                  <div className="flex items-start justify-between gap-3">
                    <strong className={cn("text-[17px] leading-7", feature.status === "soon" && "text-v-muted")}>{feature.title}</strong>
                    {feature.status === "live" ? <Check className="mt-1" /> : <span className="shrink-0 rounded-full border border-dashed border-v-ink/30 px-2.5 py-0.5 text-xs font-bold text-v-muted">به‌زودی</span>}
                  </div>
                  <p className="text-sm leading-7 text-v-muted">{feature.text}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <div className="flex justify-center pt-4">
          <Pill href="/start" size="lg" shine>
            همین حالا امتحان کنید
            <ArrowLeft className="size-5" />
          </Pill>
        </div>
      </div>
      <ClosingCta />
    </>
  );
}
