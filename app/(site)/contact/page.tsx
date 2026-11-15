import type { Metadata } from "next";
import { Suspense } from "react";
import { MessageSquareText, PhoneCall, Sparkles } from "lucide-react";
import { ContactForm } from "@/components/site/contact-form";
import { Marked, SectionHeading } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "تماس با ما",
  description: "برای مشاوره راه‌اندازی فروشگاه یا خبر گرفتن از تعرفه‌ها شماره‌تان را بگذارید.",
};

const reasons = [
  { icon: Sparkles, title: "مشاوره راه‌اندازی", text: "بگویید چه می‌فروشید تا بگوییم از کدام قالب و تنظیمات شروع کنید." },
  { icon: PhoneCall, title: "خبر از پلن‌های تازه", text: "به محض اعلام تعرفه پرو و مکس خبرتان می‌کنیم." },
  { icon: MessageSquareText, title: "پیشنهاد و گزارش مشکل", text: "هر چه در پنل کم دارید یا درست کار نمی‌کند بنویسید." },
];

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <SectionHeading eyebrow="تماس با ما" title={<>بگویید چطور <Marked>کمک کنیم</Marked></>} text="فرم را پر کنید؛ با همان شماره با شما تماس می‌گیریم." className="mb-14" />
      <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1fr_1.1fr]">
        <ul className="flex flex-col gap-4">
          {reasons.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-start gap-4 rounded-3xl bg-v-sand p-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white">
                <Icon className="size-6" strokeWidth={1.8} />
              </span>
              <div className="flex flex-col gap-1">
                <strong className="text-lg">{title}</strong>
                <span className="text-sm leading-7 text-v-muted">{text}</span>
              </div>
            </li>
          ))}
        </ul>
        {/* useSearchParams داخل فرم به Suspense نیاز دارد */}
        <Suspense>
          <ContactForm />
        </Suspense>
      </div>
    </section>
  );
}
