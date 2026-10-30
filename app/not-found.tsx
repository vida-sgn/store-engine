import Link from "next/link";

export default function NotFound() {
  return (
    <div
      dir="rtl"
      className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center"
    >
      <span className="text-6xl">🔍</span>
      <h1 className="text-3xl font-bold text-zinc-900">صفحه‌ای که می‌خواستی پیدا نشد</h1>
      <p className="max-w-md leading-7 text-zinc-500">
        ممکن است آدرس را اشتباه وارد کرده باشی یا این فروشگاه وجود نداشته باشد.
      </p>
      <Link
        href="/"
        className="rounded-xl bg-zinc-900 px-6 py-2.5 font-medium text-white transition hover:bg-zinc-700"
      >
        بازگشت به صفحه اصلی
      </Link>
    </div>
  );
}
