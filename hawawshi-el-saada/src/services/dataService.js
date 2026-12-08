// ============================================================
// طبقة البيانات (Data Service)
// كل اتصال الموقع بقاعدة البيانات يمر من هنا فقط.
//
//  * لو مفاتيح Supabase موجودة  => يتصل بقاعدة البيانات الحقيقية (الأساسي).
//  * لو مش موجودة (تشغيل محلي)  => Fallback تلقائي على localStorage بنفس الشكل،
//    عشان تقدر تجرب الموقع كله بدون أي إعداد.
//
// ملاحظة: في وضع localStorage الطلبات بتتخزن في نفس المتصفح فقط، فلينك
// إدارة الطلب بيفتح على نفس الجهاز بس. للتجربة الحقيقية بين جهازين فعّل Supabase.
//
// شكل بيانات الطلب (camelCase) ثابت في الوضعين، ودوال Supabase (RPC) بترجعه بنفس الشكل.
// ============================================================
import { supabase, isSupabaseConfigured } from './supabaseClient';
import { storeConfig } from '../config/storeConfig';
import { categories as fbCategories, products as fbProducts, customizationGroups, GROUP_META, sampleReviews } from '../data/menuData';
import { normalizePhone } from '../utils/helpers';
import { local, readJson, writeJson } from '../utils/storage';

export const dataMode = isSupabaseConfigured ? 'supabase' : 'local';

// ---------- أدوات localStorage للوضع المحلي ----------
const LS = {
  orders: 'hs_local_orders',
  customers: 'hs_local_customers',
  reviews: 'hs_local_reviews',
  counter: 'hs_local_counter',
};
const read = (key, fallback) => readJson(local, key, fallback);
const write = (key, value) => writeJson(local, key, value);

// يشغّل دالة RPC على Supabase ويرمي الخطأ لو حصل
async function rpc(fn, args) {
  const { data, error } = await supabase.rpc(fn, args);
  if (error) throw new Error(error.message);
  return data;
}

// ============================================================
// 1) المنيو
// ============================================================
const fallbackMenu = () => ({ categories: fbCategories, products: fbProducts, groups: customizationGroups, source: 'local' });

export async function fetchMenu() {
  if (dataMode === 'local') return fallbackMenu();
  try {
    const [c, p, o] = await Promise.all([
      supabase.from('categories').select('*').order('sort_order'),
      supabase.from('products').select('*').order('sort_order'),
      supabase.from('product_options').select('*').is('product_id', null).order('sort_order'),
    ]);
    // لو الجداول فاضية أو حصل خطأ => نستخدم المنيو الاحتياطي من menuData.js
    if (c.error || p.error || !c.data?.length || !p.data?.length) return fallbackMenu();

    const catSlugById = Object.fromEntries(c.data.map((x) => [x.id, x.slug]));
    const categories = c.data.map((x) => ({ id: x.slug, name: x.name, icon: x.icon }));
    const products = p.data.map((x) => ({
      id: x.slug,
      categoryId: catSlugById[x.category_id],
      name: x.name,
      description: x.ingredients || x.description || '',
      isNew: Boolean(x.is_new),
      price: Number(x.price),
      tags: x.tags || [],
      bestSeller: x.is_best_seller,
      custom: x.is_customizable,
    }));

    // تحويل product_options إلى مجموعات تخصيص (لو مفيش => نستخدم الافتراضي)
    let groups = customizationGroups;
    if (!o.error && o.data?.length) {
      const byGroup = {};
      o.data.forEach((r) => {
        (byGroup[r.option_group] ||= []).push(r);
      });
      groups = Object.keys(GROUP_META)
        .filter((id) => byGroup[id])
        .map((id) => ({
          id,
          ...GROUP_META[id],
          defaultId: byGroup[id].find((r) => r.is_default)?.option_key || null,
          options: byGroup[id].map((r) => ({ id: r.option_key, label: r.label, price: Number(r.price_delta) })),
        }));
    }
    return { categories, products, groups, source: 'supabase' };
  } catch {
    return fallbackMenu();
  }
}

export async function fetchZones() {
  if (dataMode === 'local') return storeConfig.zones;
  try {
    const { data, error } = await supabase.from('delivery_zones').select('*').order('id');
    if (error || !data?.length) return storeConfig.zones;
    return data.map((z) => ({
      id: z.id,
      name: z.name,
      deliveryFee: Number(z.delivery_fee),
      minOrder: Number(z.min_order),
      estimatedMinutes: z.estimated_minutes,
    }));
  } catch {
    return storeConfig.zones;
  }
}

// ============================================================
// 2) العملاء والكوبونات
// ============================================================
// يرجع: { ordersCount, points, lastOrderItems }
export async function fetchCustomerSummary(phone) {
  const p = normalizePhone(phone);
  if (dataMode === 'supabase') return rpc('get_customer_summary', { p_phone: p });
  const customers = read(LS.customers, {});
  const orders = read(LS.orders, []).filter((o) => o.customerPhone === p && o.status !== 'cancelled');
  const last = orders[orders.length - 1];
  return {
    exists: Boolean(customers[p]),
    ordersCount: orders.length,
    points: customers[p]?.points || 0,
    lastOrderItems: last ? last.items.map((i) => ({ productId: i.productId, ...i })) : [],
  };
}

// كوبونات الوضع المحلي (للتجربة فقط) - نفس الكوبون التجريبي في schema.sql
const LOCAL_COUPONS = { SAADA15: { type: 'percent', value: 15, minOrder: 150 } };

export async function validateCoupon(code, subtotal) {
  if (dataMode === 'supabase') return rpc('validate_coupon', { p_code: code, p_subtotal: subtotal });
  const c = LOCAL_COUPONS[String(code).trim().toUpperCase()];
  if (!c) return { valid: false, message: 'كود الخصم غير صحيح أو منتهي' };
  if (subtotal < c.minOrder) return { valid: false, message: `الكود ده للطلبات من ${c.minOrder} جنيه فأكثر` };
  return { valid: true, code: String(code).trim().toUpperCase(), type: c.type, value: c.value };
}

// ============================================================
// 3) الطلبات
// ============================================================
// payload: { name, phone, fulfillmentType, zoneId, zoneName, address, gpsUrl, paymentMethod,
//            subtotal, deliveryFee, discountTotal, pointsUsed, pointsDiscount, couponCode,
//            total, notes, estimatedMinutes, items:[{productId,name,qty,unitPrice,options,notes}] }
export async function createOrder(payload) {
  if (dataMode === 'supabase') return rpc('create_order', { p: payload });

  // ---- الوضع المحلي ----
  const phone = normalizePhone(payload.phone);
  const customers = read(LS.customers, {});
  const cust = customers[phone] || { name: payload.name, points: 0 };
  if ((payload.pointsUsed || 0) > cust.points) throw new Error('not_enough_points');
  cust.name = payload.name;
  cust.points -= payload.pointsUsed || 0;
  customers[phone] = cust;
  write(LS.customers, customers);

  const n = read(LS.counter, 1000) + 1;
  write(LS.counter, n);
  const now = new Date().toISOString();
  const order = {
    orderNumber: `HS-${n}`,
    status: 'new',
    fulfillmentType: payload.fulfillmentType,
    customerName: payload.name,
    customerPhone: phone,
    address: payload.address,
    gpsUrl: payload.gpsUrl,
    zoneName: payload.zoneName,
    paymentMethod: payload.paymentMethod,
    subtotal: payload.subtotal,
    deliveryFee: payload.deliveryFee,
    discountTotal: payload.discountTotal,
    pointsUsed: payload.pointsUsed || 0,
    pointsDiscount: payload.pointsDiscount || 0,
    couponCode: payload.couponCode || null,
    total: payload.total,
    notes: payload.notes,
    courierPhone: null,
    createdAt: now,
    receivedAt: null,
    inOvenAt: null,
    outAt: null,
    deliveredAt: null,
    estimatedDeliveryAt: new Date(Date.now() + (payload.estimatedMinutes || 45) * 60000).toISOString(),
    reviewed: false,
    pointsAwarded: false,
    items: payload.items,
    history: [{ status: 'new', at: now }],
  };
  const orders = read(LS.orders, []);
  orders.push(order);
  write(LS.orders, orders);
  return { orderNumber: order.orderNumber };
}

// نسخة عامة من الطلب (بدون الموبايل والعنوان) للتتبع
const publicView = (o) => {
  const { customerPhone, address, gpsUrl, pointsUsed, couponCode, pointsAwarded, ...rest } = o;
  return { ...rest, customerName: (o.customerName || '').split(' ')[0] };
};

// تتبع برقم الطلب أو رقم الموبايل
export async function trackOrder(query) {
  if (dataMode === 'supabase') return rpc('track_order', { p_query: query });
  let q = String(query).trim().toUpperCase().replace('#', '');
  if (/^\d{3,6}$/.test(q)) q = `HS-${q}`;
  const orders = read(LS.orders, []);
  let found = orders.find((o) => o.orderNumber === q);
  if (!found) {
    const phone = normalizePhone(query);
    if (phone.length === 11) found = [...orders].reverse().find((o) => o.customerPhone === phone);
  }
  return found ? publicView(found) : null;
}

const checkPinLocal = (pin) => {
  if (pin !== storeConfig.staffPin) throw new Error('invalid_pin');
};

// تفاصيل الطلب الكاملة لصفحة المطعم (محمية بالـ PIN)
export async function fetchOrderForStaff(orderNumber, pin) {
  if (dataMode === 'supabase') return rpc('get_order_for_staff', { p_order_number: orderNumber, p_pin: pin });
  checkPinLocal(pin);
  return read(LS.orders, []).find((o) => o.orderNumber === orderNumber) || null;
}

// قائمة طلبات المطعم (الشغالة أولاً ثم آخر طلبات اليومين) - محمية بالـ PIN
export async function listOrdersForStaff(pin) {
  if (dataMode === 'supabase') return (await rpc('list_orders_for_staff', { p_pin: pin })) || [];
  checkPinLocal(pin);
  const active = (o) => o.status !== 'delivered' && o.status !== 'cancelled';
  const all = [...read(LS.orders, [])].reverse();
  return [...all.filter(active), ...all.filter((o) => !active(o))].slice(0, 60);
}

// تحديث حالة الطلب. عند "delivered" تتضاف نقاط الولاء للعميل تلقائياً.
export async function setOrderStatus({ orderNumber, status, courierPhone = '', pin }) {
  const points = storeConfig.loyalty.pointsPerOrder;
  if (dataMode === 'supabase') {
    return rpc('update_order_status', {
      p_order_number: orderNumber,
      p_status: status,
      p_courier_phone: courierPhone,
      p_pin: pin,
      p_points: points,
    });
  }
  checkPinLocal(pin);
  const orders = read(LS.orders, []);
  const o = orders.find((x) => x.orderNumber === orderNumber);
  if (!o) throw new Error('order_not_found');
  if ((o.status === 'delivered' || o.status === 'cancelled') && o.status !== status) throw new Error('order_closed');
  const now = new Date().toISOString();
  const prev = o.status;
  o.status = status;
  if (courierPhone) o.courierPhone = courierPhone;
  const stamp = { received: 'receivedAt', in_oven: 'inOvenAt', out_for_delivery: 'outAt', delivered: 'deliveredAt' }[status];
  if (stamp && !o[stamp]) o[stamp] = now;
  if (prev !== status) o.history.push({ status, at: now });

  const customers = read(LS.customers, {});
  const c = customers[o.customerPhone];
  if (status === 'delivered' && !o.pointsAwarded && c) {
    c.points += points;
    o.pointsAwarded = true;
  }
  if (status === 'cancelled' && prev !== 'cancelled' && c) c.points += o.pointsUsed || 0; // رجّع النقاط
  write(LS.customers, customers);
  write(LS.orders, orders);
  return o;
}

// ============================================================
// 4) التقييمات
// ============================================================
export async function submitReview({ orderNumber, rating, comment }) {
  if (dataMode === 'supabase') return rpc('submit_review', { p_order_number: orderNumber, p_rating: rating, p_comment: comment });
  const orders = read(LS.orders, []);
  const o = orders.find((x) => x.orderNumber === orderNumber);
  if (!o || o.status !== 'delivered') throw new Error('order_not_delivered');
  if (o.reviewed) throw new Error('already_reviewed');
  o.reviewed = true;
  write(LS.orders, orders);
  // في الوضع المحلي التقييم يظهر مباشرة (في Supabase لازم الأدمن يعتمده أولاً)
  const reviews = read(LS.reviews, []);
  reviews.push({ id: `l${Date.now()}`, customer_name: (o.customerName || '').split(' ')[0], rating, comment });
  write(LS.reviews, reviews);
}

// التقييمات المعتمدة فقط
export async function fetchApprovedReviews() {
  if (dataMode === 'supabase') {
    const { data, error } = await supabase
      .from('reviews')
      .select('id, customer_name, rating, comment')
      .eq('is_approved', true)
      .order('created_at', { ascending: false })
      .limit(12);
    return error ? [] : data || [];
  }
  const real = read(LS.reviews, []);
  return storeConfig.showSampleReviews ? [...real, ...sampleReviews] : real;
}
