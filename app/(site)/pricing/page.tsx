import type { Metadata } from "next";
import { Faq, PlanCards } from "@/components/site/sections";
import { Marked, Pill, SectionHeading } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "تعرفه‌ها",
  description: "شروع با ویترینو رایگان است. تعرفه پلن‌های پرو و مکس به‌زودی اعلام می‌شود.",
};

export default function PricingPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pt-16 pb-20 md:px-8 md:pt-24">
        <SectionHeading
          eyebrow="تعرفه‌ها"
          title={<>رایگان شروع کنید؛ هر وقت <Marked>لازم شد</Marked> ارتقا دهید</>}
          text="پلن رایگان همین حالا فعال است و به کارت بانکی نیاز ندارد. قیمت پلن‌های پرو و مکس هنوز اعلام نشده است."
          className="mb-14"
        />
        <PlanCards />
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl bg-v-sand p-6 text-center md:flex-row md:p-8 md:text-right">
          <div className="flex flex-col gap-1">
            <strong className="text-lg">می‌خواهید از زمان اعلام تعرفه‌ها باخبر شوید؟</strong>
            <span className="text-sm text-v-muted">شماره‌تان را بگذارید؛ فقط برای همین موضوع تماس می‌گیریم.</span>
          </div>
          <Pill href="/contact?topic=pricing" variant="dark">
            خبرم کنید
          </Pill>
        </div>
      </section>
      <div className="bg-v-sand">
        <Faq />
      </div>
    </>
  );
}
