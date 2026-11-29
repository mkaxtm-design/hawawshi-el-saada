// ============================================================
// دوال مساعدة عامة: تنسيق الأسعار والأرقام والوقت، حالة المطعم (مفتوح/مغلق)،
// حساب أسعار التخصيص، وبناء رسالة الواتساب ورابط إدارة الطلب.
// ============================================================
import { storeConfig } from '../config/storeConfig';

// ---------- الأسعار ----------
export const formatPrice = (n) => `${Math.round(Number(n) || 0)} ج.م`;

// ---------- الموبايل ----------
// يحوّل الأرقام العربية ويشيل الرموز ويوحّد الصيغة إلى 01xxxxxxxxx
export function normalizePhone(input = '') {
  let d = String(input)
    .replace(/[٠-٩]/g, (c) => '٠١٢٣٤٥٦٧٨٩'.indexOf(c))
    .replace(/\D/g, '');
  if (d.startsWith('0020')) d = '0' + d.slice(4);
  else if (d.startsWith('20') && d.length === 12) d = '0' + d.slice(2);
  return d;
}
export const isValidPhone = (p) => /^01[0125]\d{8}$/.test(normalizePhone(p));

// ---------- الوقت ----------
// يحوّل "12:00" إلى "12:00 ظهراً" (للعرض فقط)
export function formatTimeAr(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  const h12 = h % 12 === 0 ? 12 : h % 12;
  let period = 'صباحاً';
  if (h === 0) period = 'منتصف الليل';
  else if (h >= 12 && h < 16) period = 'ظهراً';
  else if (h >= 16 && h < 19) period = 'عصراً';
  else if (h >= 19) period = 'مساءً';
  return `${h12}:${String(m).padStart(2, '0')} ${period}`;
}

// يعرض وقت ISO بتوقيت القاهرة، مثال "٣:٢٠ م"
export function formatClock(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleTimeString('ar-EG', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: storeConfig.hours.timezone,
  });
}

// الدقائق منذ بداية اليوم بتوقيت القاهرة
function cairoMinutes(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: storeConfig.hours.timezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date);
  const h = Number(parts.find((p) => p.type === 'hour').value) % 24;
  const m = Number(parts.find((p) => p.type === 'minute').value);
  return h * 60 + m;
}
const toMinutes = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

// هل المطعم مفتوح الآن؟ (يدعم الإغلاق بعد منتصف الليل مثل 12:00 -> 02:00)
export function isStoreOpen(date = new Date()) {
  const { open, close, forceOpenForTesting } = storeConfig.hours;
  if (forceOpenForTesting) return true;
  const now = cairoMinutes(date);
  const o = toMinutes(open);
  const c = toMinutes(close);
  return o < c ? now >= o && now < c : now >= o || now < c;
}

// ---------- التخصيص (ظبّط رغيفك) ----------
// الاختيارات الافتراضية لكل مجموعة
export function getDefaultSelection(groups) {
  const sel = {};
  groups.forEach((g) => {
    sel[g.id] = g.type === 'multi' ? [] : g.defaultId || g.options[0]?.id;
  });
  return sel;
}

// مجموع زيادات الاختيارات على السعر الأساسي
export function selectionExtra(groups, sel) {
  let extra = 0;
  groups.forEach((g) => {
    const chosen = g.type === 'multi' ? sel[g.id] || [] : [sel[g.id]];
    g.options.forEach((o) => {
      if (chosen.includes(o.id)) extra += Number(o.price) || 0;
    });
  });
  return extra;
}

// نصوص الاختيارات للعرض في السلة والواتساب، مثل ["عيش: بلدي", "إضافات: بسطرمة، هلابينو"]
export function selectionLabels(groups, sel) {
  const labels = [];
  groups.forEach((g) => {
    if (g.type === 'multi') {
      const names = g.options.filter((o) => (sel[g.id] || []).includes(o.id)).map((o) => o.label);
      if (names.length) labels.push(`${g.short || g.label}: ${names.join('، ')}`);
    } else {
      const opt = g.options.find((o) => o.id === sel[g.id]);
      if (opt) labels.push(`${g.short || g.label}: ${opt.label}`);
    }
  });
  return labels;
}

// مفتاح فريد لعنصر السلة (نفس المنتج + نفس الاختيارات + نفس الملاحظة = عنصر واحد)
export const makeCartKey = (productId, labels = [], notes = '') =>
  [productId, ...labels, notes.trim()].join('|');

// ---------- الصور ----------
// يحوّل '/images/x.jpg' إلى مسار يعمل مع base './' على GitHub Pages
export function resolveAsset(path) {
  if (!path) return '';
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path;
  const base = import.meta.env.BASE_URL || './';
  return base + path.replace(/^\.?\//, '');
}

// ---------- حالات الطلب ----------
export const STATUS_LABELS = {
  new: 'تم إرسال الطلب - في انتظار تأكيد المطعم',
  received: 'تم الاستلام',
  in_oven: 'في الفرن',
  out_for_delivery: 'خرج مع الطيار',
  delivered: 'وصل',
  cancelled: 'تم إلغاء الطلب',
};
export const isFinalStatus = (s) => s === 'delivered' || s === 'cancelled';

// ---------- الواتساب ----------
export const whatsappUrl = (text = '') =>
  `https://wa.me/${storeConfig.contact.whatsappIntl}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

// رابط الإدارة السحري: مبني من رابط الموقع الحالي (يعمل على أي دومين)
export const buildManageLink = (orderNumber) =>
  `${window.location.origin}${window.location.pathname}#/manage-order/${orderNumber}`;

const PAYMENT_NAMES = { cash: 'كاش عند الاستلام', instapay: 'إنستاباي', wallet: 'محفظة إلكترونية' };

// يبني رسالة الواتساب المنسقة اللي بتوصل للمطعم
export function buildWhatsAppMessage(o) {
  const L = [];
  L.push(`🔔 *طلب جديد #${o.orderNumber}*`);
  L.push('━━━━━━━━━━');
  L.push(`👤 الاسم: ${o.name}`);
  L.push(`📱 الموبايل: ${o.phone}`);
  L.push(`🚚 النوع: ${o.fulfillmentType === 'delivery' ? 'توصيل للعنوان' : 'استلام من الفرع'}`);
  if (o.fulfillmentType === 'delivery') {
    L.push(`📍 المنطقة: ${o.zoneName}`);
    if (o.address) L.push(`🏠 العنوان: ${o.address}`);
    if (o.gpsUrl) L.push(`🗺️ الموقع: ${o.gpsUrl}`);
  }
  L.push('━━━━━━━━━━');
  L.push('🍽️ *الأصناف:*');
  o.items.forEach((it, i) => {
    L.push(`${i + 1}) ${it.qty}× ${it.name} — ${Math.round(it.unitPrice * it.qty)} ج.م`);
    if (it.options?.length) L.push(`   ▫️ ${it.options.join(' | ')}`);
    if (it.notes) L.push(`   📝 ${it.notes}`);
  });
  L.push('━━━━━━━━━━');
  L.push(`المجموع: ${Math.round(o.subtotal)} ج.م`);
  if (o.discountTotal > 0) L.push(`🏷️ الخصم: -${Math.round(o.discountTotal)} ج.م`);
  if (o.pointsDiscount > 0) L.push(`⭐ خصم النقاط: -${Math.round(o.pointsDiscount)} ج.م`);
  if (o.fulfillmentType === 'delivery') L.push(`🛵 التوصيل: ${Math.round(o.deliveryFee)} ج.م`);
  L.push(`💰 *الإجمالي: ${Math.round(o.total)} ج.م*`);
  L.push(`💳 الدفع: ${PAYMENT_NAMES[o.paymentMethod] || o.paymentMethod}`);
  if (o.notes) L.push(`📝 ملاحظات: ${o.notes}`);
  L.push('━━━━━━━━━━');
  L.push('🔗 *لإدارة الطلب (للمطعم):*');
  L.push(buildManageLink(o.orderNumber));
  return L.join('\n');
}

// رسالة خطأ مفهومة من أخطاء قاعدة البيانات
export function friendlyError(err) {
  const m = String(err?.message || err || '');
  if (m.includes('invalid_pin')) return 'الـ PIN غير صحيح (تأكد إنه نفس القيمة في Supabase وفي storeConfig.js)';
  if (m.includes('not_enough_points')) return 'رصيد النقاط غير كافٍ';
  if (m.includes('invalid_phone')) return 'رقم الموبايل غير صحيح';
  if (m.includes('order_closed')) return 'الأوردر ده اتقفل قبل كده';
  if (m.includes('already_reviewed')) return 'تم تقييم الطلب ده قبل كده';
  return 'حصلت مشكلة، حاول تاني بعد لحظات';
}
