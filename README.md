# حواوشي السعادة 🥖

موقع مطعم (React + Vite + Tailwind + Supabase) جاهز للرفع على GitHub Pages.

## التشغيل المحلي
```bash
npm install
npm run dev      # تجربة محلية
npm run build    # بناء للنشر
```
بدون ملف `.env` الموقع يشتغل على `localStorage` (للتجربة فقط).

## ربط Supabase
1. أنشئ مشروع على supabase.com ثم افتح **SQL Editor** وشغّل ملف `supabase/schema.sql`.
2. انسخ `.env.example` إلى `.env` وضع `VITE_SUPABASE_URL` و `VITE_SUPABASE_ANON_KEY`.
3. غيّر الـ PIN في **مكانين متطابقين**: `staffPin` في `src/config/storeConfig.js` وجدول `app_settings` (key = `staff_pin`).

## صفحة المطعم (إدارة الطلبات)
افتح `https://موقعك/#/manage-order` على موبايل المطعم واحفظه كاختصار. هيطلب الـ PIN ثم يعرض قائمة الطلبات (بتتحدث تلقائياً)، واضغط على أي طلب لتحديث حالته. رسالة الواتساب فيها رقم الطلب فقط (بدون أي رابط).

## اللوجو والصور
ضع `logo-hero.png` (الملون) و `logo-mono.png` (أبيض/أسود) داخل `public/images/`. لحد ما تضيفهم بيظهر الرغيف المبتسم بدلهم. صور الأصناف اختيارية من `src/config/images.js` (قسم `products`).

## إعادة تشغيل قاعدة البيانات
لو كنت شغّلت النسخة القديمة من `schema.sql`، شغّل الملف الجديد كله تاني في SQL Editor (آمن) علشان يتحدث المنيو والدوال.

## النشر على GitHub Pages
Settings → Pages → Source = **GitHub Actions**، ثم أضف السرّين `VITE_SUPABASE_URL` و `VITE_SUPABASE_ANON_KEY` في Secrets، ثم Push على `main`.

## أين أعدّل؟
| المطلوب | الملف |
|---|---|
| الأرقام، المواعيد، المناطق، الخصومات، النقاط، الـ PIN | `src/config/storeConfig.js` |
| الأسعار والأصناف والأقسام وخيارات "ظبّط رغيفك" | `src/data/menuData.js` |
| صفحة القسم (القسم المفتوح + الأقسام المقفولة) | `src/pages/CategoryPage.jsx` |
| الصور والفيديو (ضعها في `public/images/`) | `src/config/images.js` |
| الألوان والأنيميشن | `tailwind.config.js` |
| نصوص قصتنا | `src/components/About.jsx` |

قبل الإطلاق: اجعل `forceOpenForTesting` = `false` في `storeConfig.js`.

## ستارة الافتتاح + أسماء اللوجوهات
- الستارة في `src/components/Splash.jsx` و`Splash.css`، وإعداداتها في `storeConfig.intro` (`enabled`, `autoOpenSeconds`, `oncePerSession`). مفيش ستارة في `/manage-order`.
- ملفات اللوجو داخل `public/images/`:
  - `logo-hero.png` (إجباري): اللوجو الملوّن في الـHero وقصتنا.
  - `logo-mono.png` (إجباري): الهيدر، وبديل للفوتر والستارة (بيتحول أبيض تلقائياً).
  - `logo-footer.png` (اختياري): لوجو الفوتر أسفل اليمين.
  - `logo-intro.png` (اختياري): اللوجو على الستارة.
- لو عايز لوجو واحد في كل حتة: ارفع `logo-mono.png` و`logo-hero.png` بس.
- روابط السوشيال والخريطة في `storeConfig.social` و`storeConfig.branch.mapsUrl`.
