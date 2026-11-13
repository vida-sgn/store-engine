"use client";

import { DropZone } from "@measured/puck";
import { cn } from "@/lib/utils";
import {
  customBg,
  customGap,
  customPadding,
  customRadius,
  fontClassFor,
  pxClassFor,
  toneSurface,
  type SectionFont,
  type Tone,
} from "./shared";

export type ContainerDirection = "column" | "row";
export type ContainerGap = "sm" | "md" | "lg" | "custom";
export type ContainerWidth = "boxed" | "full";
export type ContainerJustify = "start" | "center" | "end" | "between";
export type ContainerAlignItems = "start" | "center" | "end" | "stretch";
export type ContainerRadius = "none" | "sm" | "md" | "lg" | "custom";
export type ContainerTag = "div" | "section" | "header" | "footer";
export type ContainerBackground = "none" | Tone | "custom";
export type ContainerPadding = "none" | "sm" | "md" | "lg" | "custom";
export type ContainerFrame = "none" | "bordered" | "elevated";

export interface ContainerProps {
  /** چیدمان بچه‌ها: ستونی یا سطری */
  direction?: ContainerDirection;
  /** فاصله بین بچه‌ها؛ عدد = فاصلهٔ سفارشی به پیکسل */
  gap?: ContainerGap | number;
  /** فاصلهٔ سفارشی بین بچه‌ها (px)؛ فقط وقتی `gap` روی `custom` است */
  gapCustom?: number;
  /** boxed = عرض محدود ۱۱۴۰ پیکسل و وسط‌چین، full = تمام‌عرض */
  contentWidth?: ContainerWidth;
  /** حداقل ارتفاع کادر به پیکسل */
  minHeight?: number;
  justify?: ContainerJustify;
  alignItems?: ContainerAlignItems;
  /** پس‌زمینه: پریست پالت، هگز سفارشی، یا `custom` که رنگش در `bgCustom` است */
  background?: ContainerBackground | string;
  /** کد هگز پس‌زمینهٔ سفارشی؛ رنگ متن خودکار بر اساس روشنایی انتخاب می‌شود */
  bgCustom?: string;
  radius?: ContainerRadius | number;
  /** گردی سفارشی گوشه‌ها (px)؛ فقط وقتی `radius` روی `custom` است */
  radiusCustom?: number;
  /** فاصله داخلی کادر؛ بدون آن بچه‌ها به لبه می‌چسبند. عدد = پیکسل */
  padding?: ContainerPadding | number;
  /** فاصلهٔ داخلی سفارشی (px)؛ فقط وقتی `padding` روی `custom` است */
  paddingCustom?: number;
  /** کادر و سایه؛ بدون آن کانتینر از صفحه جدا دیده نمی‌شود */
  frame?: ContainerFrame;
  /** تگ معنایی HTML */
  tag?: ContainerTag;
  /** فونت محتوای کانتینر (به بچه‌ها ارث می‌رسد) */
  font?: SectionFont;
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
}

const directionClass: Record<ContainerDirection, string> = {
  column: "flex-col",
  row: "flex-row",
};

const gapClass: Record<ContainerGap, string> = {
  sm: "gap-2",
  md: "gap-4",
  lg: "gap-8",
  custom: "",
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
  custom: "",
};

const paddingClass: Record<ContainerPadding, string> = {
  none: "",
  sm: "p-3",
  md: "p-6",
  lg: "p-8",
  custom: "",
};

const frameClass: Record<ContainerFrame, string> = {
  none: "",
  bordered: "border border-zinc-200/80",
  elevated: "border border-zinc-200/60 shadow-sm",
};

/** از پالت مشترک هم پس‌زمینه و هم رنگ متن را برمی‌داریم؛ بچه‌ها رنگ خوانا را به ارث می‌برند */
const surfaceClasses = (background: ContainerProps["background"]) => {
  // در حالت سفارشی رنگ inline می‌نشیند، پس پالت و رنگ متنش کنار می‌رود
  const surf = toneSurface(background);
  return surf ? [surf.bg, surf.base] : undefined;
};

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
  gapCustom,
  contentWidth = "boxed",
  minHeight = 96,
  justify = "start",
  alignItems = "stretch",
  background = "none",
  bgCustom,
  radius = "none",
  radiusCustom,
  padding = "none",
  paddingCustom,
  frame = "none",
  tag = "div",
  font,
  weight,
}: ContainerProps) => {
  const Tag = tag;
  /**
   * در حالت سطری و ترازِ وسط، بلاک‌های درون‌خطی (دکمه، آیکون، تیتر) باید کنار هم
   * بنشینند؛ نه اینکه هرکدام کل عرض را بگیرند یا در هم فشرده شوند. `my-4` خودِ این
   * بلاک‌ها هم داخل ردیف حذف می‌شود تا ردیف تراز بماند.
   */
  const inlineRow = direction === "row" && alignItems === "center";

  return (
    <Tag
      dir="rtl"
      className={cn(
        "my-4 w-full",
        widthClass[contentWidth],
        surfaceClasses(background),
        pxClassFor(radiusClass, radius),
        pxClassFor(paddingClass, padding),
        frameClass[frame],
        fontClassFor(font, weight)
      )}
      style={{
        minHeight,
        ...customBg(background, bgCustom),
        ...customRadius(radius, radiusCustom),
        ...customPadding(padding, paddingCustom),
      }}
    >
      <DropZone
        zone="content"
        minEmptyHeight={64}
        className={cn(
          "flex w-full",
          directionClass[direction],
          pxClassFor(gapClass, gap),
          justifyClass[justify],
          alignItemsClass[alignItems],
          direction === "row" && "flex-wrap",
          inlineRow && "[&>*]:my-0 [&>*]:w-auto [&>*]:shrink-0"
        )}
        style={customGap(gap, gapCustom)}
      />
    </Tag>
  );
};
