import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const url = req.nextUrl;
  const hostname = req.headers.get("host") || "";
  const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || "localhost:3000";

  // اگر کاربر مستقیم به مسیرهای /admin یا /store رفته، بدون تغییر عبور بده
  if (url.pathname.startsWith("/admin") || url.pathname.startsWith("/store")) {
    return NextResponse.next();
  }

  // استخراج ساب‌دامین برای معماری Multi-Tenant
  const currentHost = hostname.replace(`.${rootDomain}`, "");

  if (currentHost && currentHost !== rootDomain && currentHost !== "www") {
    const targetPath = url.pathname === "/" ? "/home" : url.pathname;
    return NextResponse.rewrite(
      new URL(`/store/${currentHost}${targetPath}`, req.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api/|_next/|_static/|_vercel|[\\w-]+\\.\\w+).*)"],
};