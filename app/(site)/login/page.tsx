import type { Metadata } from "next";
import { PanelLogin } from "@/components/site/panel-login";

export const metadata: Metadata = { title: "ورود به پنل فروشگاه" };

export default function LoginPage() {
  return (
    <section className="mx-auto flex max-w-md flex-col gap-8 px-4 py-16 md:py-24">
      <div className="flex flex-col gap-3 text-center">
        <h1 className="text-3xl font-black">ورود به پنل فروشگاه</h1>
        <p className="text-sm leading-7 text-v-muted">نشانی فروشگاهتان را وارد کنید؛ در قدم بعد با شماره موبایل وارد می‌شوید.</p>
      </div>
      <PanelLogin />
    </section>
  );
}
