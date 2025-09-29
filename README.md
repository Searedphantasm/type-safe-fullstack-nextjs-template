# Type-Safe Fullstack Next.js Template

تمپلیتی مینیمال، ماژولار و تایپ‌سیف برای شروع سریع اپلیکیشن‌های فول‌استک TypeScript با Next.js (App Router) + tRPC v11 + TanStack Query + Drizzle ORM + PostgreSQL + Zod + Tailwind v4 + Biome.

> EN: A lean, batteries-included, type-safe starter for building fullstack React/Next.js apps with end-to-end TypeScript safety (tRPC + Zod + Drizzle + React Query).

> هدف: داشتن یک اسکلت تمیز، تایپ‌سیف و قابل توسعه برای آموزش یا لانچ سریع MVP.

---

## فهرست مطالب

1. ویژگی‌ها (Features)
2. استک و وابستگی‌ها
3. ساختار پوشه‌ها
4. شروع سریع (Quick Start)
5. سفارشی‌سازی (Customize & Rebrand)
6. اسکریپت‌ها
7. تنظیم متغیرهای محیطی
8. پایگاه‌داده و Drizzle ORM
9. tRPC – الگوی کلاینت/سرور
10. استیت سمت کلاینت (React Query + tRPC)
11. استایل و فونت
12. کیفیت کد (Biome)
13. توسعه و دیباگ
14. دیپلوی (Vercel و ...)
15. تست (پیشنهاد آینده)
16. TODO / Roadmap
17. لایسنس
18. چرا این استک؟ (Why This Stack)
19. نگهدارنده (Maintainer)

---

### 1. ویژگی‌ها

- کاملاً تایپ‌سیف End-to-End با tRPC + Zod.
- سرور و کلاینت مشترک در Type Definitions (بدون تولید کد جداگانه).
- React 19 + Next.js 15 (App Router) با Turbopack در dev.
- مدیریت داده سمت کلاینت با TanStack Query v5 و DevTools در حالت توسعه.
- سریالایز امن داده‌های پیچیده با SuperJSON.
- ORM سبک و تایپ‌درایون با Drizzle + قابلیت Migration.
- Tailwind CSS v4 (PostCSS Plugin) — بدون config اضافه (نسخه جدید).
- ابزار یکپارچه فرمت و لینت (Biome) سریع‌تر از ESLint + Prettier.
- ساختار ساده و قابل‌گسترش روترهای tRPC.
- آماده برای دیپلوی روی Vercel.

### 2. استک و وابستگی‌ها

| لایه | ابزار |
|------|-------|
| Framework | Next.js 15 (App Router) |
| UI Runtime | React 19 |
| API Layer | tRPC v11 |
| Data Fetching | TanStack React Query v5 |
| Serialization | SuperJSON |
| Validation | Zod |
| Database | PostgreSQL (pg driver) |
| ORM & Migrations | Drizzle ORM + drizzle-kit |
| Styling | Tailwind CSS v4 PostCSS Plugin |
| Tooling | TypeScript 5, Biome, Turbopack |

### 3. ساختار پوشه‌ها

```text
src/
  app/                 # App Router (Next.js)
    api/trpc/[trpc]/   # tRPC HTTP handler (fetch adapter)
    layout.tsx         # Root layout (جهت rtl، فونت ها، Providers)
    page.tsx           # صفحه نمونه با فراخوانی سروری + کلاینت
    providers.tsx      # Provider های React Query و tRPC
  components/          # کامپوننت‌های کلاینتی
  db/
    client.ts          # اتصال Drizzle به DATABASE_URL
    schema.ts          # (فعلاً خالی) تعریف جداول Drizzle
  server/
    trpc-context.ts    # ساخت کانتکست tRPC (شامل dbClient)
    trpc.ts            # initTRPC و تعریف router/procedure پایه
    caller.ts          # ایجاد server-side caller برای استفاده مستقیم در سرور
    routers/           # روترهای tRPC (مثال: example.ping)
  utils/
    trpcClient.ts      # ایجاد کلاینت tRPC + لینک‌ها + base URL logic
```

### 4. شروع سریع (Quick Start)

پیش‌نیازها: Node.js 18+ ، یک Postgres در دسترس.

1. ریپازیتوری را کلون کنید.

1. نصب پکیج‌ها:

```powershell
npm install
```

1. ایجاد فایل `.env` بر اساس `.env.example` و قرار دادن `DATABASE_URL` معتبر.

1. (در صورت تعریف Schema) اجرای مهاجرت‌ها:

```powershell
npx drizzle-kit generate ; npx drizzle-kit push
```

1. اجرای توسعه:

```powershell
npm run dev
```

1. باز کردن: <http://localhost:3000>

### 5. سفارشی‌سازی (Customize & Rebrand)

برای استفاده به عنوان یک «Template» عمومی:

1. تغییر نام پوشه ریپو و `name` در `package.json` (مثلاً: `fullstack-starter`, `acme-app`).
2. (اختیاری) حذف یا ویرایش بخش لایسنس در صورت نیاز به لایسنس دیگر.
3. افزودن جداول اولیه در `src/db/schema.ts` و اجرای مهاجرت.
4. ایجاد روترهای جدید در `src/server/routers/*` و اضافه کردنشان به `_app.ts`.
5. اگر Auth نیاز دارید: افزودن Auth.js / Lucia / Clerk (پیشنهاد در Roadmap).
6. اگر می‌خواهید این تمپلیت را به عنوان پایه چند پروژه استفاده کنید، می‌توانید از آن یک ریپو Template GitHub بسازید (Settings > General > Template Repository).

اسکریپت ساده تغییر نام پکیج (PowerShell):
 
```powershell
(Get-Content package.json) -replace '"name": "parsa-teaching-app"','"name": "fullstack-template"' | Set-Content package.json
```

---

### 6. اسکریپت‌ها (npm scripts)

| Script | توضیح |
|--------|-------|
| dev | اجرای Next.js با Turbopack |
| build | بیلد پروداکشن |
| start | استارت سرور بیلد شده |
| lint | بررسی کد با Biome |
| format | فرمت خودکار کد با Biome |

### 7. متغیرهای محیطی

فایل نمونه: `.env.example`

| متغیر | توضیح |
|-------|-------|
| DATABASE_URL | کانکشن استرینگ Postgres (مانند: `postgres://user:pass@host:5432/dbname`) |
| NEXT_PUBLIC_BASE_URL (اختیاری) | Base URL در SSR (اگر روی پورت/دامنه دلخواه دیپلوی شد) |

نمونه PowerShell برای ست کردن موقت در سشن فعلی:

```powershell
$env:DATABASE_URL = "postgres://user:pass@localhost:5432/parsa_db"
```

### 8. پایگاه‌داده و Drizzle ORM

- فایل `schema.ts` فعلاً خالی است تا با نیازهای آموزشی/پروژه پر شود.
- پس از تعریف جداول (مثلاً users، lessons، ...):
  1. `npx drizzle-kit generate` برای تولید مایگریشن.
  2. `npx drizzle-kit push` برای اعمال روی دیتابیس.
- پیشنهاد: ساخت پوشه `drizzle/` (به صورت خودکار توسط generate) برای نگهداری SQL migrations.

نمونه ساده (اضافه کنید داخل `schema.ts`):

```ts
import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const lessons = pgTable('lessons', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
```

### 9. tRPC – الگوی API

- روتر اصلی: `src/server/routers/_app.ts`
- افزودن یک روتر جدید:

```ts
// src/server/routers/user.ts
import { router, publicProcedure } from '../trpc';

export const userRouter = router({
  me: publicProcedure.query(() => ({ id: 1, name: 'Test User' })),
});

// سپس در _app.ts:
// import { userRouter } from './user';
// appRouter = router({ example: exampleRouter, user: userRouter });
```
 
- فراخوانی سمت سرور (Server Component یا Route Handler):

```ts
const caller = await getCaller();
const data = await caller.user.me();
```
 
- فراخوانی سمت کلاینت:

```tsx
const { data, isLoading } = trpc.user.me.useQuery();
```

### 10. استیت سمت کلاینت

- React Query Provider در `providers.tsx` تزریق شده.
- Logger Link برای tRPC فقط در توسعه فعال است.
- Batch Requests با `httpBatchLink`.

### 11. استایل و فونت

- استفاده از فونت‌های Google (Geist) با App Router Font Optimization.
- Tailwind v4 از طریق PostCSS Plugin `@tailwindcss/postcss` (نسخه جدید بدون config کلاسیک).
- می‌توانید فایل `globals.css` را گسترش دهید.

### 12. کیفیت کد (Biome)

- یکپارچه: Lint + Format.
- تنظیم در `biome.json` (قواعد recommended برای React و Next).
- اجرای خودکار سازمان‌دهی ایمپورت‌ها.

### 13. توسعه و دیباگ

- DevTools برای React Query در توسعه (`ReactQueryDevtools`).
- خطاهای tRPC در Route Handler لاگ می‌شوند.
- برای مشاهده درخواست‌ها، Network تب مرورگر + Console.

### 14. دیپلوی

#### Vercel (پیشنهادی)

1. پوش کردن ریپو به GitHub (Public).
2. اتصال ریپو در Vercel.
3. ست کردن `DATABASE_URL` در Project Settings.
4. (در صورت تغییر schema) اجرای migrations با GitHub Action یا یک Deploy Hook دستی.

#### Docker (پیشنهاد آینده)

- افزودن یک Dockerfile چند مرحله‌ای (TODO در Roadmap).

### 15. تست (آتی)

- می‌توان Vitest یا Jest اضافه کرد.
- تست‌های end-to-end: Playwright.
- تست سرور tRPC: ایجاد caller و اجرا.

### 16. TODO / Roadmap

- [ ] تکمیل `schema.ts` با جداول اولیه (users, lessons, sessions)
- [ ] افزودن auth (Auth.js یا Clerk / Lucia)
- [ ] افزودن تست (Vitest + React Testing Library)
- [ ] Dockerfile + Compose (postgres)
- [ ] CI (GitHub Actions: lint / typecheck / test / drizzle diff)
- [ ] افزودن ESLint (در صورت نیاز به قوانین خاص خارج از Biome)
- [ ] مستندسازی تصمیمات معماری در `/docs`.

### 17. لایسنس

پیشنهاد: MIT (قابل تغییر بر اساس نیاز شما).

```text
MIT License

Copyright (c) 2025

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### 18. چرا این استک؟ (Why This Stack)

| نیاز | انتخاب | دلیل |
|------|--------|-------|
| End-to-End Types | tRPC + Zod | حذف کلاس تولید کد / DTO و تضمین تایپ مشترک |
| Data Layer | Drizzle ORM | سبک، خوانا، Migration-first، خروجی SQL شفاف |
| Client Data Sync | TanStack Query | کش هوشمند، DevTools، الگوی declarative |
| Serialization | SuperJSON | پشتیبانی Date/Map/Set بدون نیاز به manual transform |
| UI Framework | Next.js App Router | SSR/SSG، Server Components، تنظیم بهینه فونت |
| DX & سرعت | Turbopack + Biome | Build سریع، lint+format یکپارچه |
| Validation | Zod | تایپ inference دقیق و اسکیمای runtime |
| محیط آموزش | ساختار ماژولار | قابل حذف/افزودن اجزاء بدون coupling شدید |

مزیت کلی: حداقل پیچیدگی برای حداکثر تایپ‌سیفتی و توسعه تدریجی.

### 19. نگهدارنده (Maintainer)

این قالب توسط پارسا مشیرپور نگهداری می‌شود.

- GitHub: [Searedphantasm](https://github.com/Searedphantasm)
- Email: [parsa.moshirpour@gmail.com](mailto:parsa.moshirpour@gmail.com)

اگر پیشنهاد، PR یا سوالی دارید خوشحال می‌شوم مشارکت کنید. می‌توانید Issue ثبت کنید یا ایمیل بزنید.

---
اگر بخشی نیاز به توضیح بیشتر دارد بگویید تا به آن اضافه کنم. موفق باشید! 🚀

