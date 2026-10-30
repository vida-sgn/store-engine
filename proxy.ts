import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// مسیریابی مالتی‌تننت: هر ساب‌دامین به ویتترین همان فروشگاه rewrite می‌شود
// (در Next.js 16 نام این فایل از middleware به proxy تغییر کرده است)
export function proxy(req: NextRequest) {
  const url = req.nextUrl;

  // اگر کاربر مستقیم به مسیرهای /admin یا /store رفته، بدون تغییر عبور بده
  if (url.pathname.startsWith("/admin") || url.pathname.startsWith("/store")) {
    return NextResponse.next();
  }

  // پورت را جدا می‌کنیم تا مقایسه در محیط توسعه (پورت‌های دلخواه) هم درست باشد
  const hostname = (req.headers.get("host") || "").split(":")[0];
  const rootDomain = (
    process.env.NEXT_PUBLIC_ROOT_DOMAIN || "localhost:3000"
  ).split(":")[0];

  const isRootHost =
    hostname === rootDomain || hostname === `www.${rootDomain}`;
  const subdomain = hostname.endsWith(`.${rootDomain}`)
    ? hostname.slice(0, hostname.length - rootDomain.length - 1)
    : "";

  // فقط ساب‌دامین‌های واقعی دامنه اصلی به ویتترین می‌روند؛ هر هاست دیگری
  // (مثل localhost بدون ساب‌دامین یا IP) به صفحه اصلی پروژه می‌رسد
  if (!isRootHost && subdomain) {
    const targetPath = url.pathname === "/" ? "/home" : url.pathname;
    return NextResponse.rewrite(
      new URL(`/store/${subdomain}${targetPath}`, req.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api/|_next/|_static/|_vercel|[\\w-]+\\.\\w+).*)"],
};
