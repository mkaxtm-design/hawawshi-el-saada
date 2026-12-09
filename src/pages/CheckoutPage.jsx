// ============================================================
// صفحة إتمام الطلب (Guest Checkout) - صفحة واحدة بدون حساب
//  1) نوع الاستلام (توصيل / استلام من الفرع)  2) البيانات + GPS
//  3) كود الخصم + خصم أول طلب + نقاط الولاء   4) طريقة الدفع (عند الاستلام فقط)
// عند التأكيد: يحفظ الأوردر في قاعدة البيانات ثم يفتح رسالة واتساب للمطعم.
// ============================================================
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Loader2, MapPin, Navigation, RotateCcw, Store, Truck } from 'lucide-react';
import { PAYMENT_METHODS, storeConfig } from '../config/storeConfig';
import { useStore } from '../context/StoreContext';
import { local, readJson, writeJson } from '../utils/storage';
import { createOrder, fetchCustomerSummary, validateCoupon } from '../services/dataService';
import {
  buildWhatsAppMessage, formatPrice, formatTimeAr, friendlyError, isValidPhone, makeCartKey, normalizePhone, whatsappUrl,
} from '../utils/helpers';

const CUSTOMER_KEY = 'hs_customer'; // بيانات العميل المحفوظة لتسهيل الطلب الجاي

export default function CheckoutPage() {
  const { cart, cartSubtotal, zones, zone: ctxZone, setZoneId, storeOpen, clearCart, replaceCart, setActiveOrder } = useStore();
  const navigate = useNavigate();
  // منطقة مضمونة حتى لو لسه ما اتحمّلتش (لتفادي أخطاء الشاشة الفاضية)
  const zone = ctxZone || zones?.[0] || storeConfig.zones[0];

  // بيانات العميل المحفوظة من آخر مرة
  const saved = useMemo(() => readJson(local, CUSTOMER_KEY, {}), []);

  // ---------- الحالة ----------
  const [fulfillment, setFulfillment] = useState('delivery'); // delivery | pickup
  const [name, setName] = useState(saved.name || '');
  const [phone, setPhone] = useState(saved.phone || '');
  const [address, setAddress] = useState(saved.address || '');
  const [gpsUrl, setGpsUrl] = useState('');
  const [gpsLoading, setGpsLoading] = useState(false);
  const [couponInput, setCouponInput] = useState('');
  const [coupon, setCoupon] = useState(null); // نتيجة الكوبون الصالح
  const [couponMsg, setCouponMsg] = useState('');
  const [payment, setPayment] = useState('cash');
  const [notes, setNotes] = useState('');
  const [summary, setSummary] = useState(null); // ملخص العميل من قاعدة البيانات
  const [rewardId, setRewardId] = useState(null); // مكافأة النقاط المختارة
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const phoneOk = isValidPhone(phone);

  // جلب ملخص العميل (عدد الطلبات + النقاط + آخر طلب) أول ما الرقم يكتمل
  useEffect(() => {
    if (!phoneOk) {
      setSummary(null);
      setRewardId(null);
      return undefined;
    }
    let cancelled = false;
    const t = setTimeout(() => {
      fetchCustomerSummary(phone)
        .then((s) => !cancelled && setSummary(s))
        .catch(() => !cancelled && setSummary(null));
    }, 400);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [phone, phoneOk]);

  // إعادة التحقق من الكوبون لو المجموع اتغير
  useEffect(() => {
    if (!coupon) return;
    validateCoupon(coupon.code, cartSubtotal)
      .then((r) => {
        if (!r.valid) {
          setCoupon(null);
          setCouponMsg(r.message);
        }
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartSubtotal]);

  // ---------- حساب الأسعار ----------
  const { offers, loyalty } = storeConfig;
  const isDelivery = fulfillment === 'delivery';
  const deliveryFee = isDelivery ? zone.deliveryFee : 0;

  // خصم أول طلب: يتفعل تلقائياً لو الرقم جديد (مفيش طلبات سابقة)
  const firstOrderDiscount = phoneOk && summary && summary.ordersCount === 0 ? Math.round((cartSubtotal * offers.firstOrderPercent) / 100) : 0;
  const couponDiscount = coupon ? (coupon.type === 'percent' ? Math.round((cartSubtotal * coupon.value) / 100) : Math.min(coupon.value, cartSubtotal)) : 0;
  // لو التراكم مقفول ناخد الخصم الأكبر فقط
  const discount = Math.min(cartSubtotal, offers.allowStacking ? firstOrderDiscount + couponDiscount : Math.max(firstOrderDiscount, couponDiscount));

  const availableRewards = summary ? loyalty.rewards.filter((r) => r.points <= summary.points) : [];
  const reward = availableRewards.find((r) => r.id === rewardId) || null;
  const pointsDiscount = reward ? Math.min(reward.discount, cartSubtotal - discount) : 0;
  const pointsUsed = reward ? reward.points : 0;

  const total = Math.max(0, cartSubtotal - discount - pointsDiscount + deliveryFee);
  const belowMin = isDelivery && cartSubtotal < zone.minOrder;

  // ---------- الأحداث ----------
  const applyCoupon = async () => {
    setCouponMsg('');
    if (!couponInput.trim()) return;
    try {
      const r = await validateCoupon(couponInput, cartSubtotal);
      if (r.valid) setCoupon(r);
      else {
        setCoupon(null);
        setCouponMsg(r.message);
      }
    } catch {
      setCouponMsg('مقدرناش نتحقق من الكود دلوقتي');
    }
  };

  // تحديد الموقع بالـ GPS وتحويله لرابط Google Maps
  const locate = () => {
    if (!navigator.geolocation) return setError('المتصفح مش بيدعم تحديد الموقع');
    setGpsLoading(true);
    setError('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsUrl(`https://www.google.com/maps?q=${pos.coords.latitude},${pos.coords.longitude}`);
        setGpsLoading(false);
      },
      () => {
        setGpsLoading(false);
        setError('مقدرناش نحدد موقعك، اكتب العنوان بالتفصيل.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  // إعادة آخر طلب بضغطة واحدة
  const reorder = () => {
    const items = summary.lastOrderItems.map((i) => ({
      key: makeCartKey(i.productId || i.name, i.options || [], i.notes || ''),
      productId: i.productId || i.name,
      name: i.name,
      unitPrice: Number(i.unitPrice),
      qty: i.qty,
      options: i.options || [],
      notes: i.notes || '',
    }));
    replaceCart(items);
  };

  const submit = async () => {
    setError('');
    if (!storeOpen) return setError(`المطعم مغلق دلوقتي، هنفتح الساعة ${formatTimeAr(storeConfig.hours.open)}`);
    if (!name.trim()) return setError('اكتب اسمك من فضلك');
    if (!phoneOk) return setError('رقم الموبايل لازم يكون 11 رقم (مثال 01012345678)');
    if (isDelivery && !address.trim() && !gpsUrl) return setError('اكتب عنوانك أو حدد موقعك بالـ GPS');
    if (belowMin) return setError(`الحد الأدنى للطلب في ${zone.name} هو ${formatPrice(zone.minOrder)}`);

    setSubmitting(true);
    try {
      const cleanPhone = normalizePhone(phone);
      const items = cart.map((i) => ({ productId: i.productId, name: i.name, qty: i.qty, unitPrice: i.unitPrice, options: i.options, notes: i.notes }));
      const payload = {
        name: name.trim(), phone: cleanPhone, fulfillmentType: fulfillment,
        zoneId: isDelivery ? zone.id : null, zoneName: isDelivery ? zone.name : null,
        address: isDelivery ? address.trim() : null, gpsUrl: isDelivery ? gpsUrl || null : null,
        paymentMethod: payment, subtotal: cartSubtotal, deliveryFee, discountTotal: discount,
        pointsUsed, pointsDiscount, couponCode: coupon?.code || null, total, notes: notes.trim(),
        estimatedMinutes: isDelivery ? zone.estimatedMinutes : 20, items,
      };
      const { orderNumber } = await createOrder(payload);

      // رسالة الواتساب للمطعم (فيها رابط الإدارة السحري)
      const waUrl = whatsappUrl(buildWhatsAppMessage({ ...payload, orderNumber }));
      writeJson(local, CUSTOMER_KEY, { name: name.trim(), phone: cleanPhone, address: address.trim() });
      setActiveOrder({ orderNumber, waUrl }); // الأوردر النشط يفضل محفوظ لحد ما يتقفل
      clearCart();
      try {
        window.open(waUrl, '_blank'); // لو المتصفح منع النافذة، شاشة التتبع فيها زر بديل
      } catch {
        /* تجاهل: الانتقال لشاشة التتبع مكمّل */
      }
      navigate(`/track/${orderNumber}`, { replace: true });
    } catch (e) {
      setError(friendlyError(e));
      setSubmitting(false);
    }
  };

  // ---------- العرض ----------
  if (cart.length === 0 && !submitting) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <div className="mb-3 text-6xl">🛒</div>
        <h1 className="mb-4 text-2xl font-black">السلة فاضية</h1>
        <Link to="/" className="btn-primary">ارجع للمنيو</Link>
      </div>
    );
  }

  const payInfo = payment === 'instapay' ? storeConfig.contact.instapayAddress : payment === 'wallet' ? storeConfig.contact.walletNumber : '';

  return (
    <div className="mx-auto grid max-w-5xl gap-6 px-4 py-8 lg:grid-cols-[1fr_340px]">
      <div className="space-y-5">
        <h1 className="text-3xl font-black">إتمام الطلب</h1>

        {/* 1) نوع الاستلام */}
        <section className="card p-4">
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'delivery', label: 'توصيل للعنوان', Icon: Truck },
              { id: 'pickup', label: 'استلام من الفرع', Icon: Store },
            ].map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => setFulfillment(id)}
                className={`flex items-center justify-center gap-2 rounded-xl border-2 py-3 font-black transition ${
                  fulfillment === id ? 'border-brand bg-brand-light text-brand' : 'border-stone-200 hover:border-brand/50'
                }`}
              >
                <Icon className="h-5 w-5" /> {label}
              </button>
            ))}
          </div>
          {isDelivery ? (
            <div className="mt-3">
              <label className="mb-1 block text-sm font-bold">منطقة التوصيل</label>
              <select value={zone.id} onChange={(e) => setZoneId(e.target.value)} className="input">
                {zones.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.name} — توصيل {z.deliveryFee} ج.م (حد أدنى {z.minOrder})
                  </option>
                ))}
              </select>
              <p className="mt-2 text-sm text-stone-600">⏱️ الوقت التقريبي: حوالي {zone.estimatedMinutes} دقيقة</p>
            </div>
          ) : (
            <p className="mt-3 text-sm text-stone-600">📍 الاستلام من فرع {storeConfig.branch.area} بدون مصاريف توصيل.</p>
          )}
        </section>

        {/* 2) بيانات العميل */}
        <section className="card space-y-3 p-4">
          <h2 className="font-black">بياناتك</h2>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="الاسم" className="input" autoComplete="name" />
          <input
            value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="رقم الموبايل (01xxxxxxxxx)"
            className="input" inputMode="tel" autoComplete="tel" dir="ltr"
          />

          {/* إعادة آخر طلب */}
          {summary?.lastOrderItems?.length > 0 && (
            <button onClick={reorder} className="btn-gold w-full !py-2.5 text-sm">
              <RotateCcw className="h-4 w-4" /> كرر آخر طلب بضغطة واحدة
            </button>
          )}
          {firstOrderDiscount > 0 && (
            <p className="animate-fade-in rounded-xl bg-green-50 p-3 text-sm font-bold text-green-700">
              🎁 مبروك! خصم {offers.firstOrderPercent}% على أول طلب اتفعّل: -{formatPrice(firstOrderDiscount)}
            </p>
          )}

          {isDelivery && (
            <>
              <textarea
                value={address} onChange={(e) => setAddress(e.target.value)} rows={2}
                placeholder="العنوان بالتفصيل (الشارع - رقم العمارة - الدور - علامة مميزة)" className="input" autoComplete="street-address"
              />
              <button type="button" onClick={locate} disabled={gpsLoading} className="btn-outline w-full !py-2.5 text-sm">
                {gpsLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Navigation className="h-4 w-4" />}
                تحديد موقعي بالـ GPS
              </button>
              {gpsUrl && (
                <a href={gpsUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-sm font-bold text-green-700">
                  <MapPin className="h-4 w-4" /> تم تحديد موقعك ✅ (اضغط للمعاينة)
                </a>
              )}
            </>
          )}
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} maxLength={300} placeholder="ملاحظات على الطلب (اختياري)" className="input" />
        </section>

        {/* 3) كود الخصم + النقاط */}
        <section className="card space-y-3 p-4">
          <h2 className="font-black">كود الخصم</h2>
          <div className="flex gap-2">
            <input value={couponInput} onChange={(e) => setCouponInput(e.target.value)} placeholder="اكتب الكود" className="input uppercase" dir="ltr" />
            <button onClick={applyCoupon} className="btn-primary !px-5">تطبيق</button>
          </div>
          {coupon && <p className="text-sm font-bold text-green-700">✅ تم تطبيق الكود {coupon.code}: -{formatPrice(couponDiscount)}</p>}
          {couponMsg && <p className="text-sm font-bold text-brand">{couponMsg}</p>}

          {summary && (
            <div className="border-t border-stone-100 pt-3">
              <h2 className="font-black">⭐ نقاطك: {summary.points}</h2>
              {availableRewards.length === 0 ? (
                <p className="mt-1 text-sm text-stone-500">
                  كل طلب بيوصلك بيديك {loyalty.pointsPerOrder} نقطة. من {loyalty.rewards[0].points} نقطة تقدر تستبدل بمكافأة!
                </p>
              ) : (
                <div className="mt-2 space-y-2">
                  {availableRewards.map((r) => (
                    <button
                      key={r.id}
                      onClick={() => setRewardId(rewardId === r.id ? null : r.id)}
                      className={`w-full rounded-xl border-2 p-3 text-start text-sm font-bold transition ${
                        rewardId === r.id ? 'border-gold bg-gold-light' : 'border-stone-200 hover:border-gold'
                      }`}
                    >
                      🎁 استبدل {r.points} نقطة: {r.label} (-{r.discount} ج.م)
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>

        {/* 4) الدفع (عند الاستلام فقط، بدون فيزا) */}
        <section className="card space-y-3 p-4">
          <h2 className="font-black">طريقة الدفع (عند الاستلام)</h2>
          <div className="grid gap-2 sm:grid-cols-3">
            {PAYMENT_METHODS.map((m) => (
              <button
                key={m.id}
                onClick={() => setPayment(m.id)}
                className={`rounded-xl border-2 p-3 text-sm font-bold transition ${
                  payment === m.id ? 'border-brand bg-brand-light text-brand' : 'border-stone-200 hover:border-brand/50'
                }`}
              >
                <span className="ms-1 text-lg">{m.icon}</span> {m.label}
              </button>
            ))}
          </div>
          {payInfo && <p className="rounded-xl bg-gold-light p-3 text-sm font-bold" dir="ltr">{payInfo}</p>}
        </section>
      </div>

      {/* ملخص الطلب */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="card space-y-2 p-4">
          <h2 className="mb-2 text-lg font-black">ملخص الطلب</h2>
          {cart.map((i) => (
            <div key={i.key} className="flex justify-between gap-2 text-sm">
              <span>
                {i.qty}× {i.name}
              </span>
              <span className="font-bold">{formatPrice(i.qty * i.unitPrice)}</span>
            </div>
          ))}
          <hr className="my-2 border-stone-200" />
          <Row label="المجموع" value={formatPrice(cartSubtotal)} />
          {discount > 0 && <Row label="الخصم" value={`-${formatPrice(discount)}`} green />}
          {pointsDiscount > 0 && <Row label="خصم النقاط" value={`-${formatPrice(pointsDiscount)}`} green />}
          {isDelivery && <Row label="التوصيل" value={formatPrice(deliveryFee)} />}
          <hr className="my-2 border-stone-200" />
          <div className="flex justify-between text-xl font-black">
            <span>الإجمالي</span>
            <span className="text-brand">{formatPrice(total)}</span>
          </div>

          {belowMin && <p className="rounded-xl bg-brand-light p-2 text-sm font-bold text-brand">الحد الأدنى للتوصيل لـ {zone.name}: {formatPrice(zone.minOrder)}</p>}
          {error && <p className="rounded-xl bg-brand-light p-2 text-sm font-bold text-brand">{error}</p>}

          <button onClick={submit} disabled={submitting || !storeOpen} className="btn-primary mt-2 w-full text-lg">
            {submitting ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
            {storeOpen ? 'تأكيد الطلب وإرساله بالواتساب' : `هنفتح الساعة ${formatTimeAr(storeConfig.hours.open)}`}
          </button>
          <p className="text-center text-xs text-stone-500">الدفع عند الاستلام فقط</p>
        </div>
      </aside>
    </div>
  );
}

// سطر في الملخص
function Row({ label, value, green }) {
  return (
    <div className={`flex justify-between text-sm ${green ? 'font-bold text-green-700' : ''}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
