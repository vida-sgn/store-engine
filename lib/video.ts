/** ویدئوی آپارات خود فروشگاه؛ در گالری و استوری‌ها پخش می‌شود */
export interface ProductVideo {
  hash: string;
  title: string;
  poster: string;
  /** ثانیه */
  duration: number;
}

export function aparatEmbedUrl(hash: string): string {
  return `https://www.aparat.com/video/video/embed/videohash/${hash}/vt/frame`;
}
