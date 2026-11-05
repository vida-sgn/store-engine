"use client";

import { cn } from "@/lib/utils";

export interface RichTextProps {
  heading: string;
  body: string;
  align: "start" | "center";
  boxed: boolean;
}

/**
 * متن آزاد برای صفحه‌هایی مثل «درباره ما»، «قوانین» یا «تماس با ما».
 * هر خط خالی یک پاراگراف جدید است و خط‌هایی که با «-» شروع شوند فهرست می‌شوند.
 */
export const RichText = ({ heading, body, align, boxed }: RichTextProps) => {
  const paragraphs = body.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

  return (
    <section
      dir="rtl"
      className={cn(
        "my-4",
        boxed && "rounded-3xl bg-white p-5 md:p-8",
        align === "center" && "text-center"
      )}
    >
      {heading ? <h2 className="mb-4 text-xl font-black text-zinc-900">{heading}</h2> : null}
      <div className={cn("space-y-4 text-[15px] leading-8 text-zinc-700", align === "center" && "mx-auto max-w-2xl")}>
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
