/* eslint-disable @next/next/no-img-element -- تصاویر از CDN فروشگاه می‌آیند و داخل iframe ادیتور Puck هم رندر می‌شوند */
"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, Play, X } from "lucide-react";
import { formatNumber } from "@/lib/catalog";
import { aparatEmbedUrl, type ProductVideo } from "@/lib/video";
import { cn } from "@/lib/utils";

const VISIBLE_THUMBS = 5;

export type GalleryItem =
  | { kind: "image"; src: string }
  | { kind: "video"; video: ProductVideo };

/** تصویر اصلی اول می‌آید، بعد ویدئوها، بعد بقیه تصاویر؛ مشتری ویدئو را بدون اسکرول می‌بیند */
export function buildGallery(images: string[], videos: ProductVideo[]): GalleryItem[] {
  const [first, ...rest] = images;
  return [
    ...(first ? [{ kind: "image" as const, src: first }] : []),
    ...videos.map((video) => ({ kind: "video" as const, video })),
    ...rest.map((src) => ({ kind: "image" as const, src })),
  ];
}

function formatDuration(seconds: number) {
  return `${formatNumber(Math.floor(seconds / 60))}:${formatNumber(seconds % 60).padStart(2, "۰")}`;
}

function Thumb({ item }: { item: GalleryItem }) {
  if (item.kind === "image") {
    return <img src={item.src} alt="" className="size-full object-contain mix-blend-multiply" />;
  }
  return (
    <span className="relative block size-full overflow-hidden rounded-lg bg-zinc-900">
      <img src={item.video.poster} alt="" className="size-full object-cover opacity-80" />
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid size-7 place-items-center rounded-full bg-white/90 text-zinc-900">
          <Play className="size-3.5 translate-x-px fill-current" />
        </span>
      </span>
    </span>
  );
}

/** نمای بزرگ یک آیتم؛ ویدئو با پخش‌کننده آپارات خود فروشگاه */
function Stage({ item, title }: { item: GalleryItem; title: string }) {
  if (item.kind === "video") {
    return (
      <div className="flex size-full flex-col justify-center bg-zinc-950">
        <iframe
          src={aparatEmbedUrl(item.video.hash)}
          title={item.video.title || title}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="aspect-video w-full"
        />
      </div>
    );
  }
  return <img src={item.src} alt={title} className="size-full object-contain p-6 mix-blend-multiply" />;
}

function Lightbox({
  items,
  title,
  index,
  onIndex,
  onClose,
}: {
  items: GalleryItem[];
  title: string;
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const count = items.length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      // در RTL فلش چپ یعنی آیتم بعدی
      if (e.key === "ArrowLeft") onIndex((index + 1) % count);
      if (e.key === "ArrowRight") onIndex((index - 1 + count) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count, index, onClose, onIndex]);

  const item = items[index];

  return (
    <div role="dialog" aria-label="گالری تصاویر و ویدئوها" className="fixed inset-0 z-[60] flex flex-col bg-white">
      <header className="flex items-center justify-between border-b border-zinc-100 px-4 py-3">
        <span className="text-sm text-zinc-500">
          {formatNumber(index + 1)} از {formatNumber(count)}
        </span>
        <button type="button" onClick={onClose} aria-label="بستن" className="rounded-lg p-2 text-zinc-600 hover:bg-zinc-100">
          <X className="size-6" />
        </button>
      </header>
      <div className="relative flex min-h-0 flex-1 items-center justify-center p-6">
        {item.kind === "video" ? (
          <div className="w-full max-w-4xl">
            <Stage item={item} title={title} />
          </div>
        ) : (
          <img src={item.src} alt="" className="max-h-full max-w-full object-contain" />
        )}
        {count > 1 ? (
          <>
            <button type="button" aria-label="قبلی" onClick={() => onIndex((index - 1 + count) % count)} className="absolute top-1/2 right-4 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-zinc-200 bg-white shadow">
              <ChevronRight className="size-6" />
            </button>
            <button type="button" aria-label="بعدی" onClick={() => onIndex((index + 1) % count)} className="absolute top-1/2 left-4 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-zinc-200 bg-white shadow">
              <ChevronLeft className="size-6" />
            </button>
          </>
        ) : null}
      </div>
      <div className="flex gap-2 overflow-x-auto border-t border-zinc-100 p-3 [&>:first-child]:ms-auto [&>:last-child]:me-auto">
        {items.map((it, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onIndex(i)}
            className={cn("size-16 shrink-0 rounded-xl border-2 p-1", i === index ? "border-brand" : "border-transparent")}
          >
            <Thumb item={it} />
          </button>
        ))}
      </div>
    </div>
  );
}

export function ProductGallery({
  items,
  title,
  badge,
  showThumbnails,
  toolbar,
}: {
  items: GalleryItem[];
  title: string;
  badge?: React.ReactNode;
  showThumbnails: boolean;
  /** نوار عمودی اکشن‌ها (علاقه‌مندی، اشتراک، مقایسه، نمودار قیمت) */
  toolbar?: React.ReactNode;
}) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const extra = items.length - VISIBLE_THUMBS;
  const current = items[active] ?? items[0];

  return (
    <div className="flex gap-3">
      {toolbar ? <div className="flex shrink-0 flex-col gap-1">{toolbar}</div> : null}
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-zinc-50">
          {current.kind === "image" ? (
            <button type="button" onClick={() => setLightbox(true)} className="group block size-full" aria-label="بزرگ‌نمایی تصویر">
              <img
                src={current.src}
                alt={title}
                className="size-full object-contain p-6 mix-blend-multiply transition duration-300 group-hover:scale-105"
              />
              <Expand className="absolute bottom-3 left-3 size-5 text-zinc-400 opacity-0 transition group-hover:opacity-100" />
            </button>
          ) : (
            <Stage item={current} title={title} />
          )}
          {badge && current.kind === "image" ? <div className="absolute top-3 right-3">{badge}</div> : null}
        </div>

        {showThumbnails && items.length > 1 ? (
          <div className="flex gap-2">
            {items.slice(0, VISIBLE_THUMBS).map((item, i) => {
              const isMore = i === VISIBLE_THUMBS - 1 && extra > 0;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => (isMore ? setLightbox(true) : setActive(i))}
                  aria-label={isMore ? "مشاهده همه تصاویر" : item.kind === "video" ? `ویدئو: ${item.video.title}` : `تصویر ${i + 1}`}
                  className={cn(
                    "relative aspect-square w-[18%] max-w-20 overflow-hidden rounded-xl border-2 bg-zinc-50 p-1 transition",
                    i === active && !isMore ? "border-brand" : "border-transparent hover:border-zinc-200"
                  )}
                >
                  <span className={cn("block size-full", isMore && "opacity-40 blur-[1px]")}>
                    <Thumb item={item} />
                  </span>
                  {isMore ? (
                    <span className="absolute inset-0 grid place-items-center text-sm font-bold text-zinc-700">
                      +{formatNumber(extra + 1)}
                    </span>
                  ) : item.kind === "video" && item.video.duration ? (
                    <span className="absolute bottom-1 left-1 rounded bg-zinc-900/80 px-1 text-[9px] text-white">
                      {formatDuration(item.video.duration)}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      {lightbox ? (
        <Lightbox items={items} title={title} index={active} onIndex={setActive} onClose={() => setLightbox(false)} />
      ) : null}
    </div>
  );
}
