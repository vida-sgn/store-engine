import { ArrowLeft, ChevronDown, CreditCard, Palette, ShoppingBag, Store } from "lucide-react";
import { DashboardMock } from "@/components/site/dashboard-mock";
import { CheckoutDemo, OrderFlowDemo, ThemeDemo, VariantDemo } from "@/components/site/demos";
import { ClosingCta, Faq, FeatureRow, PlanCards, Steps, Templates, ToolsGrid } from "@/components/site/sections";
import { Check, Marked, Pill, SectionHeading } from "@/components/site/ui";
import { showcaseThemes } from "@/lib/site/showcase";

const promises = ["ساخت فروشگاه در چند دقیقه", "بدون کدنویسی و بدون کارت بانکی", "۵ قالب آماده با دموی زنده"];

/** شکل‌های شناور تزئینی کنار تیتر اصلی */
function Floaters() {
  const items = [
    { icon: Store, className: "top-10 right-[6%] bg-v-sky", r: "-8deg", d: "0s" },
    { icon: ShoppingBag, className: "top-44 right-[14%] bg-v-lime", r: "10deg", d: "1.2s" },
    { icon: CreditCard, className: "top-16 left-[8%] bg-v-lilac-soft", r: "8deg", d: "0.6s" },
    { icon: Palette, className: "top-52 left-[15%] bg-[#ffe1cc]", r: "-12deg", d: "1.8s" },
  ];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
      {items.map(({ icon: Icon, className, r, d }) => (
        <span key={d} className={`v-bob absolute grid size-16 place-items-center rounded-3xl ${className}`} style={{ ["--r" as string]: r, ["--d" as string]: d }}>
          <Icon className="size-7" strokeWidth={1.7} />
        </span>
      ))}
    </div>
  );
}

export default function HomePage() {
  const themes = showcaseThemes();

  return (
    <>
      <section className="relative overflow-hidden">
        <Floaters />
        <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-7 px-4 pt-16 pb-12 text-center md:px-8 md:pt-24">
          <span className="v-rise rounded-full bg-v-sand px-4 py-2 text-sm font-bold">فروشگاه‌ساز فارسی برای شروع کسب‌وکار آنلاین</span>
          <h1 className="v-rise text-[2.5rem] leading-[1.3] font-black text-balance md:text-7xl md:leading-[1.25]" style={{ ["--d" as string]: "0.1s" }}>
            فروشگاه آنلاین <span className="text-v-blue">خودت</span> را <Marked>همین امروز</Marked> بساز
          </h1>
          <p className="v-rise max-w-2xl text-lg leading-9 text-v-muted" style={{ ["--d" as string]: "0.2s" }}>
            یک قالب انتخاب کن، محصولاتت را اضافه کن و نشانی فروشگاهت را برای مشتری بفرست. صفحه‌ساز، انبار، سفارش، کد تخفیف و حساب مشتری، همه در یک پنل فارسی آماده است.
          </p>
          <div className="v-rise flex flex-wrap justify-center gap-3" style={{ ["--d" as string]: "0.3s" }}>
            <Pill href="/start" size="lg" shine>
              رایگان شروع کنید
              <ArrowLeft className="size-5" />
            </Pill>
            <Pill href="#features" variant="orange" size="lg">
              دیدن قابلیت‌ها
              <ChevronDown className="size-5" />
            </Pill>
          </div>
          <ul className="v-rise flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium" style={{ ["--d" as string]: "0.4s" }}>
            {promises.map((promise) => (
              <li key={promise} className="flex items-center gap-2">
                <Check />
                {promise}
              </li>
            ))}
          </ul>
        </div>
        <div className="v-rise relative mx-auto max-w-6xl px-4 pb-20 md:px-8" style={{ ["--d" as string]: "0.5s" }}>
          <DashboardMock />
        </div>
      </section>

      <section id="features" className="scroll-mt-24 mx-auto flex max-w-7xl flex-col gap-6 px-4 py-20 md:px-8">
        <SectionHeading
          eyebrow="قابلیت‌ها"
          title={<>هر چیزی که یک فروشگاه لازم دارد، <Marked>در یک پنل</Marked></>}
          text="هر قابلیت را همین‌جا امتحان کنید؛ دکمه‌های این نمونه‌ها واقعاً کار می‌کنند."
          className="mb-8"
        />
        <FeatureRow
          index="۰۱"
          eyebrow="قالب و صفحه‌ساز"
          tone="bg-v-orange"
          title="با ۵ قالب آماده، فروشگاهتان با یک کلیک شکل می‌گیرد"
          text="قالب را انتخاب کنید و بعد هر صفحه را با بکش و رها کن تغییر دهید. قالب‌ها را همین‌جا عوض کنید و ببینید گوشی چطور تغییر می‌کند."
          points={["بیش از ۴۰ بلاک آماده برای صفحه اصلی، محصول و سبد خرید", "قالب جدا برای پوشاک، گجت، آرایشی و سوپرمارکت", "رنگ برند و لوگوی خودتان", "طراحی‌شده برای موبایل"]}
        >
          <ThemeDemo themes={themes} />
        </FeatureRow>
        <FeatureRow
          index="۰۲"
          eyebrow="محصول و تنوع"
          tone="bg-v-lilac-soft"
          reverse
          title="هر رنگ و هر نسخه، قیمت و موجودی خودش را دارد"
          text="رنگ و نسخه را عوض کنید: قیمت و موجودی همان لحظه تغییر می‌کند. مشتری هم در فروشگاه دقیقاً همین را می‌بیند."
          points={["تنوع رنگ، سایز و گارانتی", "قیمت قبل از تخفیف برای هر تنوع", "موجودی جدا در هر انبار", "هشدار کالای رو به اتمام"]}
        >
          <VariantDemo />
        </FeatureRow>
        <FeatureRow
          index="۰۳"
          eyebrow="تسویه و تخفیف"
          tone="bg-v-sky"
          title="مبلغ نهایی را سیستم حساب می‌کند، نه مشتری"
          text="تعداد را زیاد کنید، کد تخفیف بزنید و روش ارسال را عوض کنید. قاعده‌ها همان‌هایی است که در پنل تعریف می‌کنید: سقف تخفیف و ارسال رایگان بالای یک مبلغ."
          points={["کد تخفیف درصدی یا مبلغی با سقف و انقضا", "ارسال رایگان بالای مبلغ دلخواه", "روش ارسال مخصوص شهرهای مشخص", "کارت به کارت و پرداخت در محل"]}
        >
          <CheckoutDemo />
        </FeatureRow>
        <FeatureRow
          index="۰۴"
          eyebrow="مدیریت سفارش"
          tone="bg-v-lime"
          reverse
          title="از ثبت تا تحویل، هر سفارش فقط یک دکمه جلو می‌رود"
          text="مثل پنل واقعی، سفارش را مرحله‌به‌مرحله جلو ببرید یا لغوش کنید. مشتری وضعیت و کد رهگیری را در حساب خودش می‌بیند."
          points={["مرحله‌های مشخص و بدون جا افتادن", "برگشت خودکار کالا به انبار هنگام لغو", "تاریخچه کامل با نام کارمند", "ثبت سفارش تلفنی از داخل پنل"]}
        >
          <OrderFlowDemo />
        </FeatureRow>
      </section>

      <ToolsGrid />
      <Templates themes={themes} />
      <Steps />

      <section className="bg-v-sand py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <SectionHeading title="رایگان شروع کنید" text="پلن رایگان همین حالا فعال است. تعرفه پلن‌های بعدی به‌زودی اعلام می‌شود." className="mb-12" />
          <PlanCards compact />
        </div>
      </section>

      <Faq />
      <ClosingCta />
    </>
  );
}
