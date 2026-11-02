import type { Data } from "@measured/puck";
import type { ThemeId } from "../themes";
import { golbargTemplates } from "./golbarg";
import { pixelTemplates } from "./pixel";
import { sabzinehTemplates } from "./sabzineh";
import { termeTemplates } from "./terme";

/** چیدمان پیش‌فرض صفحه‌های هر تم (اصلی، محصول، دسته، سبد)؛ صفحه‌ای که نباشد از قالب مشترک می‌آید */
export const themeTemplates: Partial<Record<ThemeId, Record<string, Data>>> = {
  terme: termeTemplates,
  pixel: pixelTemplates,
  golbarg: golbargTemplates,
  sabzineh: sabzinehTemplates,
};
