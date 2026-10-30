import React from "react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="h-14 border-b bg-white px-6 flex items-center justify-between" dir="rtl">
        <span className="font-bold text-slate-800">پنل مدیریت فروشگاه‌ساز</span>
        <span className="text-sm text-slate-500">نسخه ۱.۰ (SDUI Engine)</span>
      </header>
      <div className="flex-1">{children}</div>
    </div>
  );
}