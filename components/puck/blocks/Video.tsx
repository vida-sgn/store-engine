"use client";

import { cn } from "@/lib/utils";
import { customBg, textOr, toneBgClass } from "./shared";

export type VideoAspect = "16:9" | "4:3" | "1:1" | "9:16";
export type VideoAlign = "start" | "center" | "end";
export type VideoWidth = 25 | 50 | 75 | 100;

export interface VideoProps {
  /** شناسهٔ ویدیوی یوتیوب؛ پیش‌فرض همان ویدیوی نمونهٔ امروز است */
  videoId?: string;
  /** نسبت ابعاد کادر ویدیو */
  aspect?: VideoAspect;
  autoplay?: boolean;
  muted?: boolean;
  loop?: boolean;
  /** نمایش کنترل‌های پلیر یوتیوب */
  showControls?: boolean;
  /** عرض کادر ویدیو به درصد؛ بدون آن «چینش» عملاً بی‌اثر بود */
  width?: VideoWidth;
  align?: VideoAlign;
  /** رنگ پس‌زمینهٔ بلوک (پریست یا هگز سفارشی) */
  background?: string;
}

const alignClass: Record<VideoAlign, string> = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
};

/** کلاس‌های literal تا Tailwind تولیدشان کند؛ رشته‌سازی در زمان اجرا کار نمی‌کند */
const aspectClass: Record<VideoAspect, string> = {
  "16:9": "aspect-video",
  "4:3": "aspect-[4/3]",
  "1:1": "aspect-square",
  "9:16": "aspect-[9/16]",
};

const widthClass: Record<VideoWidth, string> = {
  25: "w-1/4",
  50: "w-1/2",
  75: "w-3/4",
  100: "w-full",
};

/**
 * ویدیو؛ معادل «Video» المنتور.
 * آدرس ویدیو داده است و در بیلدر فقط ظاهرش (نسبت ابعاد، عرض، چینش) و رفتار پخش (پخش خودکار،
 * بی‌صدا، تکرار، کنترل‌ها) تنظیم می‌شود.
 */
export const Video = ({
  videoId,
  aspect = "16:9",
  autoplay = false,
  muted = false,
  loop = false,
  showControls = true,
  width = 100,
  align = "center",
  background = "none",
}: VideoProps) => {
  const VIDEO_ID = textOr(videoId, "aqz-KE-bpKQ");

  const params = new URLSearchParams({
    autoplay: autoplay ? "1" : "0",
    mute: muted ? "1" : "0",
    loop: loop ? "1" : "0",
    controls: showControls ? "1" : "0",
  });
  // یوتیوب برای تکرارِ یک ویدیوی تنها به پارامتر playlist هم نیاز دارد
  if (loop) params.set("playlist", VIDEO_ID);

  const src = `https://www.youtube-nocookie.com/embed/${VIDEO_ID}?${params.toString()}`;

  return (
    <section
      dir="rtl"
      className={cn("my-4 flex", alignClass[align], toneBgClass(background))}
      style={customBg(background)}
    >
      <div className={cn("overflow-hidden rounded-lg bg-zinc-950", widthClass[width], aspectClass[aspect])}>
        {/*
          `key={src}` عمدی است: پخش خودکار/بی‌صدا/تکرار/کنترل‌ها فقط در آدرس پلیر
          اثر می‌گذارند و مرورگر تا وقتی iframe از نو ساخته نشود آن‌ها را اعمال
          نمی‌کند؛ با عوض‌شدن هر تنظیم، پلیر با تنظیم تازه دوباره بارگذاری می‌شود.
        */}
        <iframe
          key={src}
          src={src}
          title="ویدیو"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="size-full border-0"
        />
      </div>
    </section>
  );
};
