"use client";

import { DropZone } from "@measured/puck";
import { cn } from "@/lib/utils";
import { tones, type Tone } from "./shared";

export type ContainerDirection = "column" | "row";
export type ContainerGap = "sm" | "md" | "lg";
export type ContainerWidth = "boxed" | "full";
export type ContainerJustify = "start" | "center" | "end" | "between";
export type ContainerAlignItems = "start" | "center" | "end" | "stretch";
export type ContainerRadius = "none" | "sm" | "md" | "lg";
export type ContainerTag = "div" | "section" | "header" | "footer";
export type ContainerBackground = "none" | Tone;

export interface ContainerProps {
  /** چیدمان بچه‌ها: ستونی یا سطری */
  direction?: ContainerDirection;
  /** فاصله بین بچه‌ها */
  gap?: ContainerGap;
  /** boxed = عرض محدود ۱۱۴۰ پیکسل و وسط‌چین، full = تمام‌عرض */
  contentWidth?: ContainerWidth;
  /** حداقل ارتفاع کادر به پیکسل */
  minHeight?: number;
  justify?: ContainerJustify;
  alignItems?: ContainerAlignItems;
  /** پس‌زمینه، فقط از پالت مشترک tones (یا بدون پس‌زمینه) */
  background?: ContainerBackground;
  radius?: ContainerRadius;
  /** تگ معنایی HTML */
  tag?: ContainerTag;
}

const directionClass: Record<ContainerDirection, string> = {
  column: "flex-col",
  row: "flex-row",
};

const gapClass: Record<ContainerGap, string> = {
  sm: "gap-2",
  md: "gap-4",
  lg: "gap-8",
};

const widthClass: Record<ContainerWidth, string> = {
  boxed: "mx-auto max-w-[1140px]",
  full: "w-full",
};

const justifyClass: Record<ContainerJustify, string> = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
};

const alignItemsClass: Record<ContainerAlignItems, string> = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
};

const radiusClass: Record<ContainerRadius, string> = {
  none: "",
  sm: "rounded",
  md: "rounded-lg",
  lg: "rounded-2xl",
};

/** از پالت مشترک فقط کلاس پس‌زمینه را برمی‌داریم؛ دقیقاً مثل toneText در Divider که text-* را برمی‌داشت */
const bgClass = (background: ContainerBackground) =>
  background === "none"
    ? ""
    : tones[background]
        .split(" ")
        .filter((c) => c.startsWith("bg-"))
        .join(" ");

/**
 * کانتینر؛ معادل «Container» المنتور.
 * هیچ داده‌ای ندارد و فقط بچه‌ها را نگه می‌دارد؛ ظاهرش (چیدمان، فاصله، عرض، پس‌زمینه، گردی، تگ) تنظیم می‌شود.
 *
 * نکتهٔ zone: Puck هر نمونهٔ کامپوننت را داخل یک DropZoneProvider با `areaId = id` همان نمونه
 * رندر می‌کند و DropZone نام zone را به‌صورت `${areaId}:${zone}` ترکیب می‌کند. پس نوشتن
 * `zone="content"` برای همهٔ نمونه‌ها کافی است و بچه‌های هر کانتینر جدا می‌مانند
 * (`<id1>:content` و `<id2>:content`).
 */
export const Container = ({
  direction = "column",
  gap = "md",
  contentWidth = "boxed",
  minHeight = 96,
  justify = "start",
  alignItems = "stretch",
  background = "none",
  radius = "none",
  tag = "div",
}: ContainerProps) => {
  const Tag = tag;

  return (
    <Tag
      dir="rtl"
      className={cn("my-4 w-full", widthClass[contentWidth], bgClass(background), radiusClass[radius])}
      style={{ minHeight }}
    >
      <DropZone
        zone="content"
        minEmptyHeight={64}
        className={cn(
          "flex w-full",
          directionClass[direction],
          gapClass[gap],
          justifyClass[justify],
          alignItemsClass[alignItems]
        )}
      />
    </Tag>
  );
};
