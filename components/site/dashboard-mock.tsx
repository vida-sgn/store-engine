import { BarChart3, Boxes, LayoutDashboard, LayoutTemplate, Package, ShoppingCart, Tag, Users } from "lucide-react";

const fa = (n: number) => new Intl.NumberFormat("fa-IR").format(n);

const menu = [
  { icon: LayoutDashboard, label: "داشبورد", active: true },
  { icon: Package, label: "محصولات" },
  { icon: ShoppingCart, label: "سفارش‌ها", badge: 3 },
  { icon: Boxes, label: "انبار" },
  { icon: Tag, label: "کد تخفیف" },
  { icon: Users, label: "مشتری‌ها" },
  { icon: LayoutTemplate, label: "صفحه‌ساز" },
];

const stats = [
  { label: "فروش امروز", value: "۴۸٫۶ م تومان", tone: "bg-v-sky" },
  { label: "سفارش تازه", value: fa(32), tone: "bg-v-lime" },
  { label: "در انتظار ارسال", value: fa(11), tone: "bg-v-lilac-soft" },
  { label: "کالای رو به اتمام", value: fa(4), tone: "bg-[#ffe1cc]" },
];

const bars = [38, 52, 44, 61, 48, 72, 58, 66, 80, 62, 74, 96];

const orders = [
  { id: "۱۲۴۸", name: "سارا م.", total: "۲٬۴۹۰٬۰۰۰", status: "در حال پردازش", tone: "bg-v-sky text-v-blue-deep" },
  { id: "۱۲۴۷", name: "امیر ر.", total: "۷٬۸۰۰٬۰۰۰", status: "ارسال شده", tone: "bg-v-lilac-soft text-[#6b3fa0]" },
  { id: "۱۲۴۶", name: "نیلا ک.", total: "۸۹۰٬۰۰۰", status: "تحویل شده", tone: "bg-v-lime text-[#2f6b0f]" },
];

/** نمای نمونه پنل مدیریت در بالای صفحه اصلی؛ اعداد نمونه‌اند و با برچسب مشخص شده‌اند */
export function DashboardMock() {
  return (
    <div role="img" aria-label="نمای نمونه داشبورد پنل مدیریت ویترینو با آمار فروش، نمودار ماهانه و آخرین سفارش‌ها" className="overflow-hidden rounded-[28px] bg-v-sand p-3 md:p-5">
      <div className="grid overflow-hidden rounded-[20px] bg-white shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)] md:grid-cols-[210px_1fr]">
        <aside className="hidden flex-col gap-1 bg-v-ink p-4 text-sm text-white/70 md:flex">
          <span className="mb-3 flex items-center gap-2 px-2 font-bold text-white">
            <span className="size-6 rounded-lg bg-v-blue" />
            پنل فروشگاه
          </span>
          {menu.map(({ icon: Icon, label, active, badge }) => (
            <span key={label} className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 ${active ? "bg-white/10 font-bold text-white" : ""}`}>
              <Icon className="size-4" />
              {label}
              {badge ? <span className="ms-auto grid size-5 place-items-center rounded-full bg-v-blue text-[11px] font-bold text-white">{fa(badge)}</span> : null}
            </span>
          ))}
        </aside>
        <div className="flex min-w-0 flex-col gap-4 p-4 md:p-6">
          <div className="flex items-center justify-between gap-3">
            <strong className="flex items-center gap-2 text-base">
              <BarChart3 className="size-5 text-v-blue" />
              داشبورد فروش
            </strong>
            <span className="rounded-full bg-v-sand px-3 py-1 text-xs text-v-muted">داده نمونه</span>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-2 rounded-2xl border border-v-line p-3.5">
                <span className={`size-7 rounded-lg ${s.tone}`} />
                <span className="text-xs text-v-muted">{s.label}</span>
                <strong className="text-lg">{s.value}</strong>
              </div>
            ))}
          </div>
          <div className="grid gap-3 lg:grid-cols-[1.5fr_1fr]">
            <div className="flex flex-col gap-3 rounded-2xl border border-v-line p-4">
              <span className="text-sm font-bold">فروش ۱۲ ماه</span>
              <div className="flex h-32 items-end gap-1.5">
                {bars.map((h, i) => (
                  <span key={i} className={`v-bar flex-1 rounded-t-md ${i === bars.length - 1 ? "bg-v-blue" : "bg-v-sky"}`} style={{ height: `${h}%`, ["--d" as string]: `${0.6 + i * 0.05}s` }} />
                ))}
              </div>
            </div>
            <ul className="flex flex-col gap-2 rounded-2xl border border-v-line p-4 text-xs">
              <li className="text-sm font-bold">آخرین سفارش‌ها</li>
              {orders.map((o) => (
                <li key={o.id} className="flex items-center gap-2 border-t border-v-line pt-2">
                  <span className="text-v-muted">#{o.id}</span>
                  <span className="min-w-0 flex-1 truncate">
                    {o.name} · {o.total}
                  </span>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 font-medium ${o.tone}`}>{o.status}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
