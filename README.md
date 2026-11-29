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

## النشر على GitHub Pages
Settings → Pages → Source = **GitHub Actions**، ثم أضف السرّين `VITE_SUPABASE_URL` و `VITE_SUPABASE_ANON_KEY` في Secrets، ثم Push على `main`.

## أين أعدّل؟
| المطلوب | الملف |
|---|---|
| الأرقام، المواعيد، المناطق، الخصومات، النقاط، الـ PIN | `src/config/storeConfig.js` |
| الأسعار والأصناف وخيارات "ظبّط رغيفك" | `src/data/menuData.js` |
| الصور والفيديو (ضعها في `public/images/`) | `src/config/images.js` |
| الألوان والأنيميشن | `tailwind.config.js` |
| نصوص قصتنا | `src/components/About.jsx` |

قبل الإطلاق: اجعل `forceOpenForTesting` = `false` في `storeConfig.js`.
