import React from "react";

export default function StorefrontLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="border-b py-4 px-6 flex justify-between items-center max-w-7xl w-full mx-auto" dir="rtl">
        <div className="font-bold text-xl">ویترین فروشگاه</div>
        <nav className="text-sm text-slate-600">سبد خرید | ورود</nav>
      </header>
      <div className="flex-1">{children}</div>
      <footer className="border-t py-6 text-center text-sm text-slate-500" dir="rtl">
        قدرت گرفته از موتور فروشگاه‌ساز Server-Driven UI
      </footer>
    </div>
  );
}