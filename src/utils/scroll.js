// ============================================================
// أدوات التمرير (Scroll Helpers)
// الهدف: منع مشكلة "الشاشة الفاضية" في كروم الموبايل عند الانتقال بين الصفحات
// بسبب قفل التمرير العالق (overflow: hidden) أو التمرير السلس أثناء تغيّر المسار.
// ============================================================
import { session } from './storage';

// فك أي قفل تمرير عالق على الصفحة
export function unlockScroll() {
  try {
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
  } catch {
    /* تجاهل */
  }
}

// تمرير فوري (بدون أنيميشن) مع بديل للمتصفحات اللي ما بتفهمش behavior:'instant'
export function scrollToY(y = 0) {
  try {
    window.scrollTo({ top: y, left: 0, behavior: 'instant' });
  } catch {
    window.scrollTo(0, y);
  }
}

// ---------- حفظ مكان الصفحة الرئيسية ----------
// بنحفظ مكان التمرير قبل الدخول لقسم، وبنرجّعه لما العميل يرجع بزر الرجوع
const HOME_KEY = 'hs_home_scroll';
export const saveHomeScroll = () => session.set(HOME_KEY, String(Math.round(window.scrollY)));
export function takeHomeScroll() {
  const y = Number(session.get(HOME_KEY));
  session.remove(HOME_KEY);
  return Number.isFinite(y) ? y : 0;
}

// الرجوع للخلف لو في تاريخ داخل الموقع، وإلا للرئيسية (مثلاً لو الرابط اتفتح مباشرة)
export function goBackOrHome(navigate) {
  const idx = window.history.state?.idx;
  if (typeof idx === 'number' && idx > 0) navigate(-1);
  else navigate('/');
}
