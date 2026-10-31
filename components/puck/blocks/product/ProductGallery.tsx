/* eslint-disable @next/next/no-img-element -- تصاویر از CDN فروشگاه می‌آیند و داخل iframe ادیتور Puck هم رندر می‌شوند */
"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Check, Expand, Share2, X } from "lucide-react";
import { formatNumber } from "@/lib/catalog";
import { cn } from "@/lib/utils";

const VISIBLE_THUMBS = 5;

function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // کاربر اشتراک‌گذاری را لغو کرد
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      aria-label="اشتراک‌گذاری"
      className="grid size-10 place-items-center rounded-xl text-zinc-600 transition hover:bg-zinc-100"
    >
      {copied ? <Check className="size-5 text-emerald-600" /> : <Share2 className="size-5" />}
    </button>
  );
}

function Lightbox({
  images,
  index,
  onIndex,
  onClose,
}: {
  images: string[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const count = images.length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      // در RTL فلش چپ یعنی تصویر بعدی
      if (e.key === "ArrowLeft") onIndex((index + 1) % count);
      if (e.key === "ArrowRight") onIndex((index - 1 + count) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count, index, onClose, onIndex]);

  return (
    <div role="dialog" aria-label="گالری تصاویر" className="fixed inset-0 z-[60] flex flex-col bg-white">
      <header className="flex items-center justify-between border-b border-zinc-100 px-4 py-3">
        <span className="text-sm text-zinc-500">
          {formatNumber(index + 1)} از {formatNumber(count)}
        </span>
        <button type="button" onClick={onClose} aria-label="بستن" className="rounded-lg p-2 text-zinc-600 hover:bg-zinc-100">
          <X className="size-6" />
        </button>
      </header>
      <div className="relative flex min-h-0 flex-1 items-center justify-center p-6">
        <img src={images[index]} alt="" className="max-h-full max-w-full object-contain" />
        {count > 1 ? (
          <>
            <button type="button" aria-label="تصویر قبلی" onClick={() => onIndex((index - 1 + count) % count)} className="absolute top-1/2 right-4 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-zinc-200 bg-white shadow">
              <ChevronRight className="size-6" />
            </button>
            <button type="button" aria-label="تصویر بعدی" onClick={() => onIndex((index + 1) % count)} className="absolute top-1/2 left-4 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-zinc-200 bg-white shadow">
              <ChevronLeft className="size-6" />
            </button>
          </>
        ) : null}
      </div>
      <div className="flex gap-2 overflow-x-auto border-t border-zinc-100 p-3 [&>:first-child]:ms-auto [&>:last-child]:me-auto">
        {images.map((src, i) => (
          <button
            key={src + i}
            type="button"
            onClick={() => onIndex(i)}
            className={cn("size-16 shrink-0 rounded-xl border-2 p-1", i === index ? "border-brand" : "border-transparent")}
          >
            <img src={src} alt="" className="size-full object-contain mix-blend-multiply" />
          </button>
        ))}
      </div>
    </div>
  );
}

export function ProductGallery({
  images,
  title,
  badge,
  showThumbnails,
}: {
  images: string[];
  title: string;
  badge?: React.ReactNode;
  showThumbnails: boolean;
}) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const extra = images.length - VISIBLE_THUMBS;

  return (
    <div className="flex flex-col gap-3">
      <div className="relative">
        <button
          type="button"
          onClick={() => setLightbox(true)}
          className="group block aspect-square w-full overflow-hidden rounded-2xl bg-zinc-50"
          aria-label="بزرگ‌نمایی تصویر"
        >
          <img
            src={images[active]}
            alt={title}
            className="size-full object-contain p-6 mix-blend-multiply transition duration-300 group-hover:scale-105"
          />
          <Expand className="absolute bottom-3 left-3 size-5 text-zinc-400 opacity-0 transition group-hover:opacity-100" />
        </button>
        {badge ? <div className="absolute top-3 right-3">{badge}</div> : null}
        <div className="absolute top-2 left-2 flex flex-col rounded-xl bg-white/80 backdrop-blur">
          <ShareButton title={title} />
        </div>
      </div>

      {showThumbnails && images.length > 1 ? (
        <div className="flex gap-2">
          {images.slice(0, VISIBLE_THUMBS).map((src, i) => {
            const isMore = i === VISIBLE_THUMBS - 1 && extra > 0;
            return (
              <button
                key={src + i}
                type="button"
                onClick={() => (isMore ? setLightbox(true) : setActive(i))}
                aria-label={isMore ? "مشاهده همه تصاویر" : `تصویر ${i + 1}`}
                className={cn(
                  "relative aspect-square w-[18%] max-w-20 overflow-hidden rounded-xl border-2 bg-zinc-50 p-1 transition",
                  i === active && !isMore ? "border-brand" : "border-transparent hover:border-zinc-200"
                )}
              >
                <img src={src} alt="" className={cn("size-full object-contain mix-blend-multiply", isMore && "opacity-40 blur-[1px]")} />
                {isMore ? (
                  <span className="absolute inset-0 grid place-items-center text-sm font-bold text-zinc-700">
                    +{formatNumber(extra + 1)}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}

      {lightbox ? (
        <Lightbox images={images} index={active} onIndex={setActive} onClose={() => setLightbox(false)} />
      ) : null}
    </div>
  );
}
