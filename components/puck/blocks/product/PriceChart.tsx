"use client";

import { useMemo, useState } from "react";
import { formatNumber } from "@/lib/catalog";
import type { PricePoint } from "@/lib/price-history";

const W = 600;
const H = 220;
const PAD = { top: 16, right: 16, bottom: 28, left: 84 };
const DAY = 86_400_000;

const dateFormat = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { day: "numeric", month: "long", year: "numeric" });
const shortDate = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { day: "numeric", month: "short" });

const toTime = (date: string) => new Date(`${date}T00:00:00`).getTime();

/**
 * نمودار پله‌ای قیمت: قیمت تا تغییر بعدی ثابت می‌ماند، پس خط افقی تا نقطه بعد ادامه دارد.
 * یک سری، بدون legend (عنوان پنجره آن را نام می‌برد)، با crosshair و tooltip و جدول تغییرات.
 */
export function PriceChart({ history }: { history: PricePoint[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const [hoverX, setHoverX] = useState(0);

  const chart = useMemo(() => {
    const points = history.map((p) => ({ t: toTime(p.date), price: p.price, date: p.date }));
    const today = new Date();
    const end = Math.max(new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime(), points.at(-1)!.t);
    // با یک نقطه، بازه یک‌روزه می‌سازیم تا خط ثابت تمام عرض را بگیرد
    const start = points[0].t;
    const span = Math.max(end - start, DAY);
    const prices = points.map((p) => p.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    const pad = max === min ? max * 0.1 : (max - min) * 0.2;
    const yMin = Math.max(0, min - pad);
    const yMax = max + pad;

    const x = (t: number) => PAD.left + ((t - start) / span) * (W - PAD.left - PAD.right);
    const y = (v: number) => PAD.top + (1 - (v - yMin) / (yMax - yMin)) * (H - PAD.top - PAD.bottom);

    let d = `M ${x(points[0].t)} ${y(points[0].price)}`;
    points.forEach((p, i) => {
      if (i > 0) d += ` H ${x(p.t)} V ${y(p.price)}`;
    });
    d += ` H ${x(start + span)}`;

    const ticks = [yMin, (yMin + yMax) / 2, yMax];
    return { points, start, span, x, y, d, ticks, min, max };
  }, [history]);

  const { points, start, span, x, y, d, ticks } = chart;

  const onMove = (e: React.PointerEvent<SVGRectElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    const t = start + ratio * span;
    // آخرین تغییر قیمتی که قبل از این لحظه ثبت شده
    let index = 0;
    points.forEach((p, i) => {
      if (p.t <= t) index = i;
    });
    setHover(index);
    setHoverX(PAD.left + Math.min(1, Math.max(0, ratio)) * (W - PAD.left - PAD.right));
  };
  const hovered = hover !== null ? points[hover] : null;
  const current = points.at(-1)!;

  return (
    <div className="flex flex-col gap-5">
      <dl className="grid grid-cols-3 gap-2 text-center">
        {[
          { label: "قیمت فعلی", value: current.price },
          { label: "کمترین قیمت", value: chart.min },
          { label: "بیشترین قیمت", value: chart.max },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl bg-zinc-50 p-3">
            <dt className="text-[11px] text-zinc-500">{item.label}</dt>
            <dd className="mt-1 text-sm font-bold text-zinc-900">{formatNumber(item.value)}</dd>
          </div>
        ))}
      </dl>

      <div className="relative" dir="ltr">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full touch-none" role="img" aria-label="نمودار تغییرات قیمت">
          {ticks.map((v) => (
            <g key={v}>
              <line x1={PAD.left} x2={W - PAD.right} y1={y(v)} y2={y(v)} stroke="currentColor" className="text-zinc-200" strokeDasharray="3 4" />
              <text x={PAD.left - 8} y={y(v)} textAnchor="end" dominantBaseline="middle" className="fill-zinc-400 text-[11px]">
                {formatNumber(Math.round(v / 1000) * 1000)}
              </text>
            </g>
          ))}
          <text x={PAD.left} y={H - 6} className="fill-zinc-400 text-[11px]">{shortDate.format(start)}</text>
          <text x={W - PAD.right} y={H - 6} textAnchor="end" className="fill-zinc-400 text-[11px]">امروز</text>

          <path d={d} fill="none" stroke="var(--brand)" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
          {points.map((p) => (
            <circle key={p.date} cx={x(p.t)} cy={y(p.price)} r={4} fill="var(--brand)" stroke="white" strokeWidth={2} />
          ))}

          {hovered ? (
            <g pointerEvents="none">
              <line x1={hoverX} x2={hoverX} y1={PAD.top} y2={H - PAD.bottom} stroke="currentColor" className="text-zinc-300" />
              <circle cx={hoverX} cy={y(hovered.price)} r={5} fill="var(--brand)" stroke="white" strokeWidth={2} />
            </g>
          ) : null}

          <rect
            x={PAD.left}
            y={0}
            width={W - PAD.left - PAD.right}
            height={H}
            fill="transparent"
            onPointerMove={onMove}
            onPointerLeave={() => setHover(null)}
          />
        </svg>
        {hovered ? (
          <div
            dir="rtl"
            className="pointer-events-none absolute top-0 -translate-x-1/2 rounded-xl bg-zinc-900 px-3 py-2 text-xs whitespace-nowrap text-white shadow-lg"
            style={{ left: `${(hoverX / W) * 100}%` }}
          >
            <div className="text-white/70">از {dateFormat.format(hovered.t)}</div>
            <div className="font-bold">{formatNumber(hovered.price)} تومان</div>
          </div>
        ) : null}
      </div>

      <div>
        <h3 className="mb-2 text-sm font-bold text-zinc-800">تغییرات ثبت‌شده</h3>
        <ul className="divide-y divide-zinc-100 rounded-2xl ring-1 ring-zinc-100">
          {[...points].reverse().map((p) => (
            <li key={p.date} className="flex justify-between px-4 py-2.5 text-sm">
              <span className="text-zinc-500">{dateFormat.format(p.t)}</span>
              <span className="font-medium text-zinc-800">{formatNumber(p.price)} تومان</span>
            </li>
          ))}
        </ul>
        {points.length === 1 ? (
          <p className="mt-3 text-xs leading-6 text-zinc-500">
            ثبت تاریخچه قیمت این کالا از {dateFormat.format(points[0].t)} شروع شده و از آن روز قیمت تغییری نکرده است.
            هر تغییر قیمت از این پس روی نمودار ثبت می‌شود.
          </p>
        ) : null}
      </div>
    </div>
  );
}
