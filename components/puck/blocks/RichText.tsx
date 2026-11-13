"use client";

import { cn } from "@/lib/utils";
import { customBg, fontClassFor, textOr, toneBgClass, type Tone } from "./shared";

export interface RichTextProps {
  /** عنوان بخش؛ خالی یعنی بدون عنوان */
  heading?: string;
  /** متن اصلی؛ هر خط خالی یک پاراگراف و خط‌های «-» یک فهرست می‌شوند */
  body?: string;
  align?: "start" | "center";
  boxed?: boolean;
  /** فونت متن */
  font?: "sans" | "display";
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /** پس‌زمینه: پریست پالت یا کد هگز سفارشی */
  background?: "none" | Tone | string;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
}

/**
 * متن آزاد برای صفحه‌هایی مثل «درباره ما»، «قوانین» یا «تماس با ما».
 * هر خط خالی یک پاراگراف جدید است و خط‌هایی که با «-» شروع شوند فهرست می‌شوند.
 */
export const RichText = ({
  heading,
  body,
  align = "start",
  boxed = true,
  font = "sans",
  weight,
  background = "none",
}: RichTextProps) => {
  const HEADING = textOr(heading, "عنوان");
  const SAMPLE_BODY = textOr(body, "متن خود را اینجا بنویسید.");

  const paragraphs = SAMPLE_BODY.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  /** با پس‌زمینهٔ سفارشی رنگ متن از روشنایی همان رنگ می‌آید تا همیشه خوانا بماند */
  const surface = customBg(background);

  return (
    <section
      dir="rtl"
      className={cn(
        "my-4",
        boxed && "rounded-3xl bg-white p-5 md:p-8",
        align === "center" && "text-center",
        toneBgClass(background),
        fontClassFor(font, weight)
      )}
      style={surface}
    >
      {HEADING ? (
        <h2 className={cn("mb-4 text-xl font-black", surface ? "" : "text-zinc-900")}>{HEADING}</h2>
      ) : null}
      <div
        className={cn(
          "space-y-4 text-[15px] leading-8",
          surface ? "" : "text-zinc-700",
          align === "center" && "mx-auto max-w-2xl"
        )}
      >
        {paragraphs.map((paragraph, i) => {
          const lines = paragraph.split("\n");
          if (lines.every((l) => l.trim().startsWith("-"))) {
            return (
              <ul key={i} className="list-inside list-disc space-y-1 marker:text-brand">
                {lines.map((l, j) => <li key={j}>{l.trim().replace(/^-\s*/, "")}</li>)}
              </ul>
            );
          }
          return <p key={i} className="whitespace-pre-line">{paragraph}</p>;
        })}
      </div>
    </section>
  );
};
