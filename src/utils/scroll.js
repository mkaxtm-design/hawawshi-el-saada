// ============================================================
// أدوات التمرير (Scroll Helpers)
// الهدف: منع مشكلة "الشاشة الفاضية" في كروم الموبايل عند الانتقال بين الصفحات
// بسبب قفل التمرير العالق (overflow: hidden) أو التمرير السلس أثناء تغيّر المسار.
// ============================================================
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
