// ============================================================
// تخزين آمن في المتصفح (localStorage / sessionStorage)
// بعض المتصفحات (متصفحات داخل التطبيقات، الوضع الخاص، حظر الكوكيز) بترمي خطأ
// عند الكتابة في التخزين، وده كان بيوقع الصفحة كلها (شاشة فاضية).
// هنا كل العمليات داخل try/catch، ولو التخزين مش شغال بنستخدم ذاكرة مؤقتة
// (الموقع يفضل شغال، بس السلة ما تتحفظش بعد الريفريش).
// ============================================================
function createStore(kind) {
  const mem = new Map(); // احتياطي لو التخزين ممنوع
  return {
    get(key) {
      try {
        return window[kind].getItem(key);
      } catch {
        return mem.has(key) ? mem.get(key) : null;
      }
    },
    set(key, value) {
      try {
        window[kind].setItem(key, value);
      } catch {
        mem.set(key, value);
      }
    },
    remove(key) {
      try {
        window[kind].removeItem(key);
      } catch {
        mem.delete(key);
      }
    },
  };
}

export const local = createStore('localStorage');
export const session = createStore('sessionStorage');

// قراءة JSON بأمان (يرجع fallback لو القيمة مش موجودة أو بايظة)
export function readJson(store, key, fallback = null) {
  try {
    const raw = store.get(key);
    if (raw == null) return fallback;
    const val = JSON.parse(raw);
    return val == null ? fallback : val;
  } catch {
    return fallback;
  }
}
export const writeJson = (store, key, value) => store.set(key, JSON.stringify(value));
