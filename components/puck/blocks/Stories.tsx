/* eslint-disable @next/next/no-img-element -- بلاک‌ها داخل iframe ادیتور Puck رندر می‌شوند و تگ img ساده‌تر و مطمئن‌تر از next/image است */
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Pause, Play, X } from "lucide-react";
import { useStore } from "@/components/storefront/store-context";
import { aparatEmbedUrl } from "@/lib/video";
import { cn } from "@/lib/utils";
import { customBg, fontStyle, resolveHref, toneSurface, type SectionFont, type Tone } from "./shared";

export interface StorySlide {
  /** آدرس تصویر؛ اگر videoHash پر باشد پوستر ویدئو است */
  image: string;
  /** شناسه ویدئوی آپارات (اختیاری) */
  videoHash: string;
  /** مدت نمایش به ثانیه */
  duration: number;
  caption: string;
  link: string;
  linkText: string;
}

export interface Story {
  title: string;
  cover: string;
  slides: StorySlide[];
}

export interface StoriesProps {
  /** فونت متن بلاک؛ «معمولی» = فونت متن، «تیتر تم» = فونت تیتر */
  font?: SectionFont;
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  size?: "small" | "medium" | "large";
  ringTone?: Tone;
  shape?: "circle" | "rounded";
  gap?: "tight" | "normal" | "wide";
  showTitle?: boolean;
  /** پس‌زمینه: پریست پالت، یا `custom` که رنگش در `bgCustom` است */
  /** پس‌زمینه: پریست پالت، «بدون رنگ» یا کد هگز سفارشی */
  background?: "none" | Tone | string;
  /** کد هگز پس‌زمینهٔ سفارشی؛ رنگ متن خودکار بر اساس روشنایی انتخاب می‌شود */
  bgCustom?: string;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
}

const sizeMap = {
  small: {
    btn: "w-16 md:w-20",
    avatar: "size-12 md:size-14",
    title: "text-[10px]",
  },
  medium: {
    btn: "w-[76px] md:w-[88px]",
    avatar: "size-[62px] md:size-[72px]",
    title: "text-[11px]",
  },
  large: {
    btn: "w-24 md:w-28",
    avatar: "size-20 md:size-24",
    title: "text-xs md:text-sm",
  },
} as const;

const gapMap = {
  tight: "gap-2",
  normal: "gap-4",
  wide: "gap-6",
} as const;

const ringGradients: Record<Tone, string> = {
  rose: "bg-gradient-to-tr from-rose-500 to-pink-500",
  sky: "bg-gradient-to-tr from-sky-500 to-blue-500",
  amber: "bg-gradient-to-tr from-amber-500 to-yellow-500",
  emerald: "bg-gradient-to-tr from-emerald-500 to-teal-500",
  violet: "bg-gradient-to-tr from-violet-500 to-purple-500",
  zinc: "bg-gradient-to-tr from-zinc-500 to-zinc-400",
};

/** منبع داده استوری‌ها؛ اگر در دسترس نباشد نمونه‌های زیر نمایش داده می‌شوند */
const STORIES_URL = "http://localhost:4000/stories";

// این آرایه فقط «حالت اولیه و جایگزین» است: تا وقتی پاسخ سرور نرسیده یا سرور خاموش است،
// بلاک استوری هرگز خالی نمی‌ماند (ادیتور و فروشگاه همیشه چیزی برای نمایش دارند).
const SAMPLE_STORIES: Story[] = [
  {
    title: "تخفیف ویژه",
    cover: "https://mosalasmarket.com/upload/image/2025/1756164175.webp",
    slides: [
      {
        image: "https://mosalasmarket.com/upload/image/2025/1756164175.webp",
        videoHash: "",
        duration: 5,
        caption: "تخفیف‌های شگفت‌انگیز این هفته را از دست ندهید!",
        link: "category/all",
        linkText: "مشاهده محصولات",
      },
    ],
  },
  {
    title: "محصولات جدید",
    cover: "https://mosalasmarket.com/upload/image/2025/1756164175.webp",
    slides: [
      {
        image: "https://mosalasmarket.com/upload/image/2025/1756164175.webp",
        videoHash: "",
        duration: 5,
        caption: "کالکشن جدید محصولات رسید",
        link: "category/newest",
        linkText: "مشاهده جدیدترین‌ها",
      },
    ],
  },
  {
    title: "ارسال رایگان",
    cover: "https://mosalasmarket.com/upload/image/2025/1756164175.webp",
    slides: [
      {
        image: "https://mosalasmarket.com/upload/image/2025/1756164175.webp",
        videoHash: "",
        duration: 5,
        caption: "ارسال رایگان برای تمام سفارش‌های بالای ۵۰۰ هزار تومان",
        link: "category/all",
        linkText: "خرید کنید",
      },
    ],
  },
  {
    title: "پیشنهاد روز",
    cover: "https://mosalasmarket.com/upload/image/2025/1756164175.webp",
    slides: [
      {
        image: "https://mosalasmarket.com/upload/image/2025/1756164175.webp",
        videoHash: "",
        duration: 5,
        caption: "پیشنهاد ویژه امروز",
        link: "category/all",
        linkText: "مشاهده پیشنهاد",
      },
    ],
  },
];

const IMAGE_SECONDS = 5;
const TICK_MS = 50;

/** پاسخ json-server را به شکل امن به Story تبدیل می‌کند تا داده ناقص باعث کرش نشود */
function toSlide(raw: unknown): StorySlide | null {
  if (!raw || typeof raw !== "object") return null;
  const s = raw as Record<string, unknown>;
  const image = typeof s.image === "string" ? s.image : "";
  const videoHash = typeof s.videoHash === "string" ? s.videoHash : "";
  if (!image && !videoHash) return null;
  return {
    image,
    videoHash,
    duration: typeof s.duration === "number" && s.duration > 0 ? s.duration : IMAGE_SECONDS,
    caption: typeof s.caption === "string" ? s.caption : "",
    link: typeof s.link === "string" ? s.link : "",
    linkText: typeof s.linkText === "string" ? s.linkText : "",
  };
}

function toStories(raw: unknown): Story[] {
  if (!Array.isArray(raw)) return [];
  const out: Story[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const s = item as Record<string, unknown>;
    const title = typeof s.title === "string" ? s.title : "";
    const cover = typeof s.cover === "string" ? s.cover : "";
    if (!title && !cover) continue;
    const slides = Array.isArray(s.slides)
      ? s.slides.map(toSlide).filter((slide): slide is StorySlide => slide !== null)
      : [];
    out.push({ title, cover, slides });
  }
  return out;
}

function seenKey(shop: string) {
  return `store-engine:stories-seen:${shop}`;
}

function readSeen(shop: string): string[] {
  try {
    return JSON.parse(window.localStorage.getItem(seenKey(shop)) ?? "[]") as string[];
  } catch {
    return [];
  }
}

/** شناسه پایدار هر استوری برای علامت «دیده‌شده» */
const storyId = (story: Story) => `${story.title}|${story.cover}`;

function Viewer({
  stories,
  start,
  onSeen,
  onClose,
}: {
  stories: Story[];
  start: number;
  onSeen: (story: Story) => void;
  onClose: () => void;
}) {
  const { basePath } = useStore();
  const [storyIndex, setStoryIndex] = useState(start);
  const [slideIndex, setSlideIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);

  const story = stories[storyIndex];
  const slides = story.slides.length ? story.slides : [{ image: story.cover, videoHash: "", duration: IMAGE_SECONDS, caption: "", link: "", linkText: "" }];
  const slide = slides[Math.min(slideIndex, slides.length - 1)];
  const seconds = slide.duration > 0 ? slide.duration : IMAGE_SECONDS;

  const goTo = useCallback(
    (nextStory: number, nextSlide: number) => {
      setProgress(0);
      setPaused(false);
      if (nextStory < 0) return;
      if (nextStory >= stories.length) {
        onClose();
        return;
      }
      setStoryIndex(nextStory);
      setSlideIndex(nextSlide);
    },
    [stories.length, onClose]
  );

  const next = useCallback(() => {
    if (slideIndex < slides.length - 1) goTo(storyIndex, slideIndex + 1);
    else goTo(storyIndex + 1, 0);
  }, [goTo, slideIndex, slides.length, storyIndex]);

  const prev = useCallback(() => {
    if (slideIndex > 0) goTo(storyIndex, slideIndex - 1);
    else if (storyIndex > 0) goTo(storyIndex - 1, 0);
    else setProgress(0);
  }, [goTo, slideIndex, storyIndex]);

  useEffect(() => {
    onSeen(story);
  }, [story, onSeen]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setProgress((p) => p + TICK_MS / (seconds * 1000)), TICK_MS);
    return () => clearInterval(id);
  }, [paused, seconds, storyIndex, slideIndex]);

  useEffect(() => {
    if (progress >= 1) {
      const id = setTimeout(next, 0);
      return () => clearTimeout(id);
    }
  }, [progress, next]);

  // وقتی مشتری روی پخش‌کننده ویدئو کلیک می‌کند فوکوس به iframe می‌رود؛ استوری صبر می‌کند
  useEffect(() => {
    if (!slide.videoHash) return;
    const onBlur = () => setPaused(true);
    window.addEventListener("blur", onBlur);
    return () => window.removeEventListener("blur", onBlur);
  }, [slide.videoHash]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") next();
      if (e.key === "ArrowRight") prev();
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [next, prev, onClose]);

  return (
    <div dir="rtl" role="dialog" aria-label={`استوری ${story.title}`} className="fixed inset-0 z-[80] flex items-center justify-center bg-zinc-950/95">
      <button type="button" onClick={prev} aria-label="استوری قبلی" className="absolute left-[calc(50%+min(25.3vh,230px)+16px)] hidden size-11 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25 md:grid">
        <ChevronRight className="size-6" />
      </button>
      <button type="button" onClick={next} aria-label="استوری بعدی" className="absolute right-[calc(50%+min(25.3vh,230px)+16px)] hidden size-11 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25 md:grid">
        <ChevronLeft className="size-6" />
      </button>

      <div className="relative flex h-full w-full flex-col overflow-hidden bg-white md:h-[min(90vh,820px)] md:w-auto md:aspect-[9/16] md:rounded-3xl">
        <div className="absolute inset-x-0 top-0 z-20 bg-gradient-to-b from-zinc-950/50 to-transparent p-3 pb-8">
          <div className="flex gap-1" dir="ltr">
            {/* نوارهای پیشرفت از راست به چپ پر می‌شوند تا با جهت خواندن یکی باشند */}
            {slides.map((_, i) => (
              <span key={i} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/40" style={{ order: slides.length - i }}>
                <span
                  className="ms-auto block h-full rounded-full bg-white"
                  style={{ width: `${i < slideIndex ? 100 : i === slideIndex ? Math.min(progress, 1) * 100 : 0}%` }}
                />
              </span>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 text-white">
            {story.cover ? (
              <img src={story.cover} alt="" className="size-9 rounded-full bg-white object-contain p-0.5" />
            ) : (
              <span className="size-9 rounded-full bg-zinc-200" />
            )}
            <span className="flex-1 text-sm font-bold">{story.title}</span>
            <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "ادامه" : "توقف"} className="rounded-full p-1.5 hover:bg-white/15">
              {paused ? <Play className="size-5" /> : <Pause className="size-5" />}
            </button>
            <button type="button" onClick={onClose} aria-label="بستن" className="rounded-full p-1.5 hover:bg-white/15">
              <X className="size-6" />
            </button>
          </div>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center bg-zinc-50">
          {slide.videoHash ? (
            <div className="flex size-full flex-col justify-center bg-zinc-950">
              <iframe
                key={slide.videoHash}
                src={aparatEmbedUrl(slide.videoHash)}
                title={slide.caption || story.title}
                allow="autoplay; fullscreen"
                allowFullScreen
                className="relative z-10 aspect-video w-full"
              />
            </div>
          ) : slide.image ? (
            <img src={slide.image} alt={slide.caption} className="size-full object-contain p-8 mix-blend-multiply" />
          ) : (
            <div className="size-full bg-zinc-200" />
          )}
          {/* نیمه چپ = بعدی، نیمه راست = قبلی (راست‌به‌چپ)؛ نگه‌داشتن انگشت استوری را نگه می‌دارد */}
          {!slide.videoHash ? (
            <div className="absolute inset-0 flex">
              <button
                type="button"
                aria-label="قبلی"
                className="h-full w-1/2"
                onClick={prev}
                onPointerDown={() => setPaused(true)}
                onPointerUp={() => setPaused(false)}
              />
              <button
                type="button"
                aria-label="بعدی"
                className="h-full w-1/2"
                onClick={next}
                onPointerDown={() => setPaused(true)}
                onPointerUp={() => setPaused(false)}
              />
            </div>
          ) : null}
        </div>

        {slide.caption || slide.link ? (
          <div className={cn("z-20 flex flex-col items-center gap-3 p-5 text-center", slide.videoHash ? "bg-zinc-950 text-white" : "bg-white text-zinc-800")}>
            {slide.caption ? <p className="text-sm leading-7 font-medium">{slide.caption}</p> : null}
            {slide.link ? (
              <Link
                href={resolveHref(basePath, slide.link)}
                onClick={onClose}
                className="rounded-full bg-brand px-6 py-2.5 text-sm font-bold text-on-brand shadow-lg shadow-brand/30"
              >
                {slide.linkText || "مشاهده"}
              </Link>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/** استوری‌های صفحه اصلی به سبک دیجی‌کالا: دایره‌ها با حلقه رنگی، دیده‌شده‌ها خاکستری */
export const Stories = ({
  size = "medium",
  ringTone = "rose",
  shape = "circle",
  gap = "normal",
  showTitle = true,
  background = "none",
  bgCustom,
  font,
  weight,
}: StoriesProps) => {
  const { shopSlug } = useStore();
  const [stories, setStories] = useState<Story[]>(SAMPLE_STORIES);
  const [open, setOpen] = useState<number | null>(null);
  const [seen, setSeen] = useState<string[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    const load = async () => {
      try {
        const res = await fetch(STORIES_URL, { signal: controller.signal, cache: "no-store" });
        if (!res.ok) return;
        const data = toStories(await res.json());
        // پاسخ خالی یا نامعتبر = همان نمونه‌ها بمانند
        if (!active || !data.length) return;
        setStories(data);
      } catch {
        // json-server خاموش است یا درخواست لغو شد؛ نمونه‌های پیش‌فرض سر جای خود می‌مانند
      }
    };

    void load();

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  useEffect(() => {
    const id = setTimeout(() => setSeen(readSeen(shopSlug)), 0);
    return () => clearTimeout(id);
  }, [shopSlug]);

  const markSeen = useCallback(
    (story: Story) => {
      setSeen((current) => {
        const sid = storyId(story);
        if (current.includes(sid)) return current;
        const next = [...current, sid];
        try {
          window.localStorage.setItem(seenKey(shopSlug), JSON.stringify(next));
        } catch {
          // ذخیره نشد؛ فقط تا پایان همین نشست دیده‌شده می‌ماند
        }
        return next;
      });
    },
    [shopSlug]
  );

  const close = useCallback(() => setOpen(null), []);

  if (!stories.length) return <></>;

  const sz = sizeMap[size] ?? sizeMap.medium;
  const gp = gapMap[gap] ?? gapMap.normal;
  const isCircle = shape === "circle";
  const ringGradient = ringGradients[ringTone] ?? ringGradients.rose;
  // عنوان استوری روی زمینهٔ خود بلاک می‌نشیند؛ رنگش از تم می‌آید تا روی زمینهٔ تیره هم خوانا باشد
  const surf = background === "custom" ? null : toneSurface(background);

  return (
    <section dir="rtl" className={cn("my-4", surf && [surf.bg, surf.base])} style={{ ...customBg(background, bgCustom), ...fontStyle(font, weight) }}>
      <h2 className="sr-only">استوری‌ها</h2>
      <ul className={cn("flex overflow-x-auto px-1 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", gp)}>
        {stories.map((story, i) => {
          const isSeen = seen.includes(storyId(story));
          return (
            <li key={i} className="shrink-0">
              <button type="button" onClick={() => setOpen(i)} className={cn("group flex flex-col items-center gap-1.5", sz.btn)}>
                <span
                  className={cn(
                    "p-[3px] transition group-hover:scale-105",
                    isCircle ? "rounded-full" : "rounded-2xl",
                    isSeen ? "bg-zinc-300" : ringGradient
                  )}
                >
                  <span className={cn("block p-[3px] bg-white", isCircle ? "rounded-full" : "rounded-xl")}>
                    {story.cover ? (
                      <img
                        src={story.cover}
                        alt=""
                        className={cn(
                          "bg-zinc-50 object-contain p-1.5 mix-blend-multiply",
                          sz.avatar,
                          isCircle ? "rounded-full" : "rounded-lg"
                        )}
                      />
                    ) : (
                      <span
                        className={cn(
                          "block bg-zinc-200",
                          sz.avatar,
                          isCircle ? "rounded-full" : "rounded-lg"
                        )}
                      />
                    )}
                  </span>
                </span>
                {showTitle ? (
                  <span className={cn("line-clamp-2 text-center leading-4", sz.title, surf ? (isSeen ? surf.muted : surf.base) : isSeen ? "text-ink/70" : "font-medium text-ink")}>
                    {story.title}
                  </span>
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>
      {open !== null ? <Viewer stories={stories} start={open} onSeen={markSeen} onClose={close} /> : null}
    </section>
  );
};
