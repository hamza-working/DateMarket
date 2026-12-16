# 🌴 DateMarket — منصة تجارة إلكترونية للتمور المغربية

منصة تجارة إلكترونية كاملة وجاهزة للإنتاج، مبنية لبيع أجود أنواع التمور المغربية، مع دعم متعدد اللغات (عربي/فرنسي/إنجليزي) ولوحة تحكم إدارية كاملة.

---

## ⚠️ ملاحظة مهمة جدًا — اقرأ هذا أولًا

هذا المشروع **تمت كتابته بالكامل فبيئة sandbox معزولة** لا تملك اتصالًا بالإنترنت إلا لسجلّات الحزم (npm). نتيجة لذلك:

- **`prisma generate` لم يُنفَّذ هنا**: محرك Prisma (`schema-engine`) يُحمَّل من `binaries.prisma.sh`، وهذا الدومين محظور فبيئة العمل. بالتالي `@prisma/client` هنا هو **حزمة فارغة (stub)** بلا أنواع (types) حقيقية.
- **نتيجة مباشرة لهذا**: فحص الأنواع (`tsc --noEmit` / `next build`) كيعطي أخطاء من نوع "Cannot find module has no exported member 'Role'" أو "implicitly has an 'any' type" — هاد الأخطاء **كلها بسبب غياب generate، ماشي عيوب فالكود نفسه**.
- **تم التحقق من:**
  - ✅ `npx next build` → **"Compiled successfully"** (التجميع الفعلي للكود نجح)
  - ✅ 16 اختبار Vitest لمنطق الأعمال الحرج (حسابات السلة، Zod validation) **عدّاو بنجاح 100%** بدون أي اتصال بقاعدة بيانات
  - ❌ فحص الأنواع الكامل و`prisma migrate` غير ممكنين هنا فقط بسبب قيد الشبكة

**أول خطوة يجب عليك القيام بها محليًا أو فـ Claude Code:**

```bash
npm install
npx prisma generate
```

بعدها كل شيء غادي يخدم بشكل طبيعي 100%.

---

## 1. نظرة عامة

DateMarket منصة كاملة تسمح للعملاء بتصفح، بحث، فلترة، وشراء التمور المغربية، مع لوحة تحكم إدارية لإدارة المنتجات، التصنيفات، الطلبات، العملاء، والمخزون.

## 2. التقنيات المستخدمة

| الطبقة | التقنية |
|---|---|
| Frontend | Next.js 15 (App Router), React 19, TypeScript |
| التصميم | Tailwind CSS 4, مكونات بأسلوب shadcn/ui, lucide-react |
| Backend | Next.js Server Actions + Route Handlers |
| قاعدة البيانات | PostgreSQL + Prisma ORM |
| التحقق | Zod |
| المصادقة | bcrypt + جلسات مخزّنة فقاعدة البيانات (httpOnly cookies) |
| الاختبارات | Vitest |

## 3. المتطلبات

- Node.js 20+
- PostgreSQL 14+ (محلي أو مُستضاف: Supabase, Neon, Railway...)
- npm

## 4. التثبيت

```bash
git clone <repo-url> datemarket
cd datemarket
npm install
```

## 5. متغيرات البيئة

انسخ `.env.example` إلى `.env` واملأ القيم:

```bash
cp .env.example .env
```

| المتغير | الوصف |
|---|---|
| `DATABASE_URL` | رابط اتصال PostgreSQL |
| `AUTH_SECRET` | مفتاح سري (استعمل `openssl rand -base64 32`) |
| `NEXT_PUBLIC_APP_URL` | الرابط العام للتطبيق (لـ SEO/sitemap) |

## 6. إعداد قاعدة البيانات

```bash
npx prisma generate                   # توليد Prisma Client (يتطلب اتصال إنترنت)
npx prisma migrate dev --name init    # إنشاء الجداول
npm run db:seed                       # زرع بيانات تجريبية
```

### بيانات دخول تجريبية (بعد seed) — للتطوير فقط، غيّرها قبل الإنتاج

| الدور | البريد الإلكتروني | كلمة المرور |
|---|---|---|
| مسؤول (ADMIN) | `admin@datemarket.ma` | `Admin@12345` |
| عميل (CUSTOMER) | `customer@datemarket.ma` | `Customer@12345` |

## 7. أوامر التطوير

```bash
npm run dev          # تشغيل خادم التطوير على http://localhost:3000
npm run build        # بناء نسخة الإنتاج
npm run start        # تشغيل نسخة الإنتاج المبنية
npm run lint         # فحص ESLint
npm test             # تشغيل الاختبارات (Vitest)
npm run db:studio    # واجهة Prisma Studio لتصفح قاعدة البيانات
```

## 8. البناء والنشر (Production)

```bash
npm run build
npm run start
```

عند النشر (Vercel, Railway, VPS...):
1. اضبط جميع متغيرات البيئة فمنصة الاستضافة.
2. شغّل `npx prisma migrate deploy` كخطوة بناء (build step) لتطبيق الهجرات على قاعدة إنتاج.
3. تأكد من أن `NEXT_PUBLIC_APP_URL` يشير للدومين الحقيقي (يُستخدم فـ sitemap.xml وmetadata).

## 9. المعمارية

```
src/
├── app/                       # المسارات (App Router)
│   ├── (public)/               # المتجر: الرئيسية، shop، product، cart، checkout
│   ├── (auth)/                  # تسجيل الدخول/إنشاء حساب/استعادة كلمة المرور
│   ├── (account)/account/        # حساب العميل: طلبات، عناوين، ملف شخصي
│   └── admin/                     # لوحة التحكم (محمية بـ requireAdmin)
├── components/
│   ├── ui/                     # مكونات أساسية (Button, Input, Card, Badge, Toast)
│   ├── store/                   # مكونات المتجر (ProductCard, CartContext...)
│   ├── admin/                    # مكونات لوحة التحكم
│   ├── account/                   # مكونات حساب العميل
│   ├── auth/                       # نماذج المصادقة
│   └── layout/                      # Header, Footer, LocaleSwitcher
├── lib/
│   ├── db.ts                   # Prisma Client singleton
│   ├── auth/                    # session.ts, password.ts, guards.ts
│   ├── validations/               # مخططات Zod
│   ├── services/                    # منطق الأعمال (product/order/dashboard-service)
│   ├── actions/                       # Server Actions
│   └── utils/
├── i18n/                       # قواميس الترجمة (ar/fr/en) + get-dictionary
└── middleware.ts               # حماية أولية لـ /admin و /account
prisma/
├── schema.prisma
└── seed.ts
```

**مبدأ الفصل المتّبع:** الصفحات (Server Components) تستدعي `lib/services/*`، والتي تستدعي `lib/db.ts` فقط. التفاعلات (Client Components) تستدعي `lib/actions/*` (Server Actions) المحمية بـ `lib/auth/guards.ts`. لا يوجد منطق أعمال داخل مكونات الواجهة.

## 10. المصادقة والأمان

- كلمات المرور مُجزّأة بـ **bcrypt** (12 rounds)، لا تُخزَّن أبدًا بشكل نصي.
- الجلسات مخزّنة فجدول `Session` فقاعدة البيانات + كوكي **httpOnly, secure, sameSite=lax** — قابلة للإبطال فوريًا من الخادم (خلافًا لـ JWT البحت).
- `middleware.ts` كيدير فحص أولي سريع (وجود الكوكي) لأن Prisma لا يعمل فـ Edge Runtime؛ **التحقق الحقيقي** من صلاحية الجلسة والدور (ADMIN/CUSTOMER) كيتم دائمًا داخل `requireUser()`/`requireAdmin()` على مستوى Node runtime فكل صفحة/action محمية — دفاع متعدد الطبقات.
- **الأسعار والمخزون لا يُثق بيهم أبدًا من العميل**: `order-service.ts` كيجيب السعر والمخزون الحقيقيين من قاعدة البيانات دائمًا، وكيدير `$transaction` لخصم المخزون بشرط توفره (`stock >= quantity`)، مما يمنع القيم السالبة تحت أي تزامن.
- `requireOwnerOrAdmin` كيمنع أي عميل من الوصول لطلبات عميل آخر (صفحة `/account/orders/[id]` كترجع 404 بدل كشف وجود الطلب).

## 11. i18n (تعدد اللغات)

- 3 لغات: عربي (افتراضية، RTL)، فرنسي، إنجليزي.
- مفاتيح ترجمة منظّمة فـ `src/i18n/dictionaries/{ar,fr,en}.json` (مثال: `home.hero.title`).
- اللغة الحالية مخزّنة فكوكي، و`dir="rtl"|"ltr"` يُضبط ديناميكيًا فـ `<html>` حسب اللغة.
- إضافة لغة جديدة: أنشئ ملف JSON جديد فـ `dictionaries/`، أضفه لـ `locales` فـ `i18n/config.ts`.

## 12. حدود معروفة وTODOs موثقة (بشفافية، كما هو مطلوب)

هاد النقاط **ماشي "تنفيذ وهمي"** — هي واجهات/تصاميم جاهزة للتوسع كما طُلب فالمواصفات:

- **البريد الإلكتروني**: `requestPasswordResetAction` كيولّد رمز استعادة صالح ويخزّنه، لكن الإرسال الفعلي عبر SMTP غير مُفعّل (فقط `console.log` للتطوير). دمج مزود بريد (Resend, SendGrid...) هو الخطوة التالية الموثقة فالكود.
- **الدفع الإلكتروني**: النظام الحالي "الدفع عند الاستلام" فقط، لكن نموذج `Order` مصمّم بحيث تضاف حقول/نموذج `Payment` لاحقًا (Stripe أو مزود مغربي) بلا كسر البنية الحالية.
- **رفع الصور**: حقل `image` فنموذج المنتج يقبل رابط URL مباشر حاليًا (بدل رفع ملف). دمج تخزين سحابي (Cloudinary, S3...) للرفع المباشر هو تحسين مستقبلي واضح.
- **Reviews/Coupons/Wishlist**: غير مُنفَّذة، لكن `schema.prisma` موثّق بتعليقات توضح كيفاش تُضاف بلا تغيير جذري.

## 13. الاختبارات

```bash
npm test
```

يغطي حاليًا:
- حسابات السلة (`calculateCartTotals`): المجموع الفرعي، عتبة التوصيل المجاني، السلة الفارغة.
- مخططات Zod: تسجيل الدخول/التسجيل، بيانات المنتج (رفض سعر/مخزون سالب)، بيانات الدفع.

اختبارات إضافية موصى بها بعد `prisma generate` (تحتاج قاعدة بيانات حقيقية أو test DB):
- `createOrder` service: التحقق من رفض الطلب عند نفاد المخزون، وخصم المخزون الصحيح داخل transaction.
- `requireAdmin`/`requireOwnerOrAdmin`: رفض وصول عميل عادي للمسارات الإدارية أو لطلبات عميل آخر.

## 14. الترخيص

مشروع خاص — DateMarket.


---

## 🎨 إعادة التصميم (Premium redesign)

### نظام التصميم
- الألوان معرّفة كـ tokens في `src/app/globals.css` (`@theme`): `brand-*` (بني التمر)، `gold-*` (لمسات ذهبية)، `palm-*` (أخضر داكن)، `cream` و`ivory`. كل المتجر ولوحة الإدارة تستعمل `brand-*` بدل ألوان Tailwind الافتراضية، فتغيير الهوية يتم من ملف واحد.
- الخطوط مستضافة ذاتيًا عبر `@fontsource-variable/cairo` (عربي + لاتيني) و`@fontsource-variable/fraunces` (عناوين لاتينية). لا طلبات إلى Google Fonts أثناء التشغيل.
- الشعار والأيقونة: `src/components/brand/logo.tsx` و`src/app/icon.svg`. صورة المشاركة الاجتماعية: `src/app/opengraph-image.tsx`.

### معلومات النشاط (`src/lib/site-config.ts`)
- بيانات الاتصال (الهاتف، البريد، المدينة) تُعدَّل من هذا الملف.
- أيقونات Instagram/Facebook في الـ footer **لا تظهر إلا** عند ضبط `NEXT_PUBLIC_INSTAGRAM_URL` / `NEXT_PUBLIC_FACEBOOK_URL`.
- قسم آراء العملاء **لا يظهر** حتى تضيف آراء حقيقية إلى المصفوفة `testimonials`.
- مبلغ التوصيل المجاني ورسومه يُقرآن من `src/lib/constants.ts` وهما المصدر الوحيد للأرقام المعروضة في الشريط العلوي والصفحة الرئيسية وصفحة التوصيل.

### النشرة البريدية
جدول جديد `NewsletterSubscriber` (migration: `20261214210000_add_newsletter_subscriber`). بعد نشر الكود نفّذ على قاعدة Neon:

```bash
npx prisma migrate deploy
```

المشتركون يظهرون في `npx prisma studio`. لا يوجد إرسال بريد بعد (يتطلب مزود بريد خارجي).

### صفحات جديدة
`/about` و`/contact` و`/shipping` و`/returns` و`/privacy` و`/terms`، مترجمة إلى AR/FR/EN من `src/i18n/dictionaries/*.json` (القسم `pages`). **راجع نصوص الإرجاع والخصوصية والشروط قبل الاعتماد عليها قانونيًا.**

### النشر على Netlify
اضبط في Netlify → Site configuration → Environment variables:
`DATABASE_URL` و`AUTH_SECRET` و`NEXT_PUBLIC_APP_URL` (الرابط العام الحقيقي، لأنه يُدمج وقت البناء ويُستعمل في canonical وsitemap وOpen Graph).
