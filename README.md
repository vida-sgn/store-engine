# فروشگاه‌ساز (Store Engine)

موتور فروشگاه‌ساز **مالتی‌تننت** با معماری **Server-Driven UI**: پنل ادمین با ویرایشگر بصری [Puck](https://puckeditor.com) چیدمان صفحه را به JSON تبدیل می‌کند و ویتترین همان JSON را سمت سرور رندر می‌کند.

## معماری

```
پنل ادمین (Puck Builder)  --PUT /api/pages/:shop/:page-->  ذخیره‌گاه JSON (.data/pages)
        |                                                              |
        |                                              GET (خوانده سمت سرور)
        v                                                              v
  /admin/[shopId]/builder/[pageId]                 /store/[shopSlug]/[...slug]  (SSR)
```

- **پروکسی مالتی‌تننت** (`proxy.ts`): هر ساب‌دامین (مثلاً `demo.localhost:3000`) به ویتترین همان فروشگاه rewrite می‌شود.
- **صفحه‌ساز** (`/admin/[shopId]/builder/[pageId]`): درگ‌اند‌دراپ بلاک‌ها با Puck؛ دکمه «انتشار» داده صفحه را به API می‌فرستد.
- **ویتترین** (`/store/[shopSlug]/[...slug]`): Server Component که JSON منتشرشده را می‌خواند و با `Render` خود Puck رندر می‌کند — رندر واقعی Server-Driven.
- **رجیستری فروشگاه‌ها** (`lib/shops.ts`): رابط بین `shopId` (پنل ادمین) و `shopSlug` (ویتترین)؛ بعداً از بک‌اند Go پر می‌شود.
- **ذخیره‌گاه صفحه** (`lib/page-store.ts`): فعلاً فایل‌محور (`.data/pages`) تا بک‌اند Go آماده شود.

## بلاک‌های آماده

| بلاک | توضیح |
| --- | --- |
| Hero | بنر اصلی با تصویر پس‌زمینه، دکمه و چینش قابل تنظیم |
| Features | شبکه مزیت‌ها با آیتم‌های تکرارشدنی (array field) |
| ProductGrid | شبکه محصولات با تعداد ستون و نمایش قیمت اختیاری |

## اجرا

```bash
npm install
npm run dev
```

- صفحه اصلی پروژه: http://localhost:3000
- پنل ادمین: http://localhost:3000/admin/1/builder/home
- ویتترین نمونه: http://localhost:3000/store/demo/home
- تست ساب‌دامین: `demo.localhost:3000`

## مراحل بعدی

- اتصال به بک‌اند Go (`NEXT_PUBLIC_API_URL`) و جایگزینی `page-store` و `shops`
- احراز هویت پنل ادمین
- بلوک‌های بیشتر (بنر تخفیف، اسلایدر، فرم تماس و…)
