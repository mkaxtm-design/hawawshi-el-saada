// ============================================================
// صفحة المطعم (محمية بـ PIN = storeConfig.staffPin)
//   /#/manage-order            => قائمة الطلبات (احفظ الرابط ده في موبايل المطعم)
//   /#/manage-order/:orderId   => تفاصيل طلب واحد + أزرار تحديث الحالة
// أزرار كبيرة لتحديث الحالة خطوة بخطوة:
//   تم الاستلام ← في الفرن ← خرج مع الطيار (+ رقم الطيار) ← تم التوصيل وإغلاق الأوردر
// كل خطوة بتتسجل بتوقيتها في قاعدة البيانات وبتظهر عند العميل في التتبع.
// عند "تم التوصيل" بتتضاف نقاط الولاء للعميل تلقائياً.
// ملاحظة: رابط الإدارة مبقاش بيتبعت في رسالة الواتساب (علشان العميل ما يشوفوش).
// ============================================================
import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Lock, Loader2, MapPin, Phone, RefreshCw } from 'lucide-react';
import { LogoMark } from '../components/Logo';
import { storeConfig } from '../config/storeConfig';
import { session } from '../utils/storage';
import { fetchOrderForStaff, listOrdersForStaff, setOrderStatus } from '../services/dataService';
import { formatClock, formatPrice, friendlyError, isFinalStatus, isValidPhone, normalizePhone } from '../utils/helpers';

const PIN_KEY = 'hs_staff_pin'; // محفوظ في sessionStorage (يتمسح بقفل التبويب)

const STATUS_AR = { new: 'جديد 🔔', received: 'تم الاستلام', in_oven: 'في الفرن', out_for_delivery: 'خرج/جاهز', delivered: 'تم التوصيل', cancelled: 'ملغي' };

// الإطار العام للصفحة
const shell = (children) => (
  <div className="min-h-screen bg-stone-100">
    <div className="mx-auto max-w-lg px-4 py-6">
      <div className="mb-4 flex items-center gap-2 text-xl font-black text-brand">
        <LogoMark size={36} /> إدارة الطلبات
      </div>
      {children}
    </div>
  </div>
);

// ---------- المكوّن الرئيسي: قفل الـ PIN ثم القائمة أو التفاصيل ----------
export default function ManageOrderPage() {
  const { orderId } = useParams();
  const [pin, setPin] = useState(() => session.get(PIN_KEY) || '');
  const [unlocked, setUnlocked] = useState(() => session.get(PIN_KEY) === storeConfig.staffPin);
  const [pinInput, setPinInput] = useState('');
  const [error, setError] = useState('');

  const unlock = (e) => {
    e.preventDefault();
    if (pinInput === storeConfig.staffPin) {
      session.set(PIN_KEY, pinInput);
      setPin(pinInput);
      setUnlocked(true);
      setError('');
    } else {
      setError('الـ PIN غلط');
    }
  };

  if (!unlocked) {
    return shell(
      <form onSubmit={unlock} className="card space-y-3 p-5">
        <div className="flex items-center gap-2 font-black"><Lock className="h-5 w-5" /> أدخل الـ PIN {orderId ? `لفتح الطلب ${orderId}` : 'لفتح الطلبات'}</div>
        <input value={pinInput} onChange={(e) => setPinInput(e.target.value)} type="password" inputMode="numeric" autoFocus className="input text-center text-2xl tracking-widest" />
        {error && <p className="text-sm font-bold text-brand">{error}</p>}
        <button className="btn-primary w-full">فتح</button>
      </form>
    );
  }
  return orderId ? <OrderView orderId={orderId} pin={pin} /> : <OrdersList pin={pin} />;
}

// ---------- قائمة الطلبات (تتحدث تلقائياً كل 10 ثواني) ----------
function OrdersList({ pin }) {
  const [orders, setOrders] = useState(undefined);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setOrders(await listOrdersForStaff(pin));
      setError('');
    } catch (e) {
      setError(friendlyError(e));
      setOrders((o) => o || []);
    }
  }, [pin]);

  useEffect(() => {
    load();
    const t = setInterval(load, 10000);
    return () => clearInterval(t);
  }, [load]);

  return shell(
    <div className="space-y-3">
      <button onClick={load} className="flex items-center gap-1 text-sm font-bold text-brand"><RefreshCw className="h-4 w-4" /> تحديث</button>
      {error && <p className="rounded-xl bg-brand-light p-3 text-sm font-bold text-brand">{error}</p>}
      {orders === undefined && <p className="py-12 text-center text-stone-500">جاري التحميل...</p>}
      {orders?.length === 0 && <p className="card p-6 text-center text-stone-500">مفيش طلبات لسه.</p>}
      {orders?.map((o) => (
        <Link key={o.orderNumber} to={`/manage-order/${o.orderNumber}`} className="card block p-4 transition hover:ring-brand">
          <div className="flex items-center justify-between">
            <span className="text-lg font-black">#{o.orderNumber}</span>
            <span className={`rounded-full px-3 py-0.5 text-sm font-black ${o.status === 'new' ? 'bg-gold text-charcoal' : isFinalStatus(o.status) ? 'bg-stone-200 text-stone-600' : 'bg-green-100 text-green-700'}`}>
              {STATUS_AR[o.status]}
            </span>
          </div>
          <div className="mt-1 text-sm text-stone-600">
            {o.customerName} · {o.fulfillmentType === 'delivery' ? o.zoneName : 'استلام من الفرع'} · {formatClock(o.createdAt)}
          </div>
          <div className="mt-1 font-black text-brand">{formatPrice(o.total)}</div>
        </Link>
      ))}
    </div>
  );
}

// ---------- تفاصيل طلب واحد ----------
function OrderView({ orderId, pin }) {
  const [order, setOrder] = useState(undefined); // undefined = بيحمّل | null = مش موجود
  const [courier, setCourier] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setOrder(await fetchOrderForStaff(orderId, pin));
    } catch (e) {
      setError(friendlyError(e));
      setOrder(null);
    }
  }, [orderId, pin]);

  useEffect(() => {
    load();
  }, [load]);

  // تنفيذ تغيير الحالة
  const update = async (status) => {
    setError('');
    if (status === 'out_for_delivery' && courier.trim() && !isValidPhone(courier)) {
      return setError('رقم الطيار غير صحيح (11 رقم)');
    }
    if (status === 'cancelled' && !window.confirm('متأكد إنك عايز تلغي الأوردر؟')) return undefined;
    setBusy(true);
    try {
      setOrder(await setOrderStatus({ orderNumber: orderId, status, courierPhone: courier.trim() ? normalizePhone(courier) : '', pin }));
    } catch (e) {
      setError(friendlyError(e));
    }
    return setBusy(false);
  };

  if (order === undefined) return shell(<p className="py-16 text-center text-stone-500">جاري التحميل...</p>);
  if (order === null) {
    return shell(
      <div className="card p-5 text-center">
        <p className="font-black">الأوردر {orderId} مش موجود</p>
        {error && <p className="mt-2 text-sm font-bold text-brand">{error}</p>}
        <p className="mt-2 text-sm text-stone-500">لو شغال بدون Supabase، افتح الصفحة على نفس المتصفح اللي اتعمل منه الطلب.</p>
        <Link to="/manage-order" className="btn-outline mt-3">كل الطلبات</Link>
      </div>
    );
  }

  // ---------- خطوات التنفيذ ----------
  const delivery = order.fulfillmentType === 'delivery';
  const flow = [
    { status: 'received', label: '✅ تم الاستلام', at: order.receivedAt },
    { status: 'in_oven', label: '🔥 في الفرن', at: order.inOvenAt },
    { status: 'out_for_delivery', label: delivery ? '🛵 خرج مع الطيار' : '🛍️ جاهز للاستلام', at: order.outAt },
    { status: 'delivered', label: delivery ? '🎉 تم التوصيل وإغلاق الأوردر' : '🎉 تم التسليم وإغلاق الأوردر', at: order.deliveredAt },
  ];
  const idx = flow.findIndex((s) => s.status === order.status);
  const next = flow[idx + 1]; // الخطوة التالية (idx = -1 لو الأوردر جديد)
  const closed = isFinalStatus(order.status);

  return shell(
    <div className="space-y-4">
      <Link to="/manage-order" className="text-sm font-bold text-brand">← كل الطلبات</Link>
      {/* رأس الطلب */}
      <div className="card p-4">
        <div className="flex items-center justify-between">
          <span className="text-2xl font-black">#{order.orderNumber}</span>
          <span className="rounded-full bg-gold-light px-3 py-1 text-sm font-black text-gold-dark">
            {order.status === 'new' ? 'جديد' : order.status === 'cancelled' ? 'ملغي' : flow[idx]?.label}
          </span>
        </div>
        <div className="mt-3 space-y-1 text-sm">
          <div>👤 {order.customerName}</div>
          <a href={`tel:${order.customerPhone}`} className="flex items-center gap-1 font-bold text-brand" dir="ltr"><Phone className="h-4 w-4" /> {order.customerPhone}</a>
          <div>🚚 {delivery ? `توصيل - ${order.zoneName}` : 'استلام من الفرع'}</div>
          {delivery && order.address && <div>🏠 {order.address}</div>}
          {delivery && order.gpsUrl && (
            <a href={order.gpsUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 font-bold text-green-700"><MapPin className="h-4 w-4" /> فتح الموقع على الخريطة</a>
          )}
          <div>💳 {{ cash: 'كاش', instapay: 'إنستاباي', wallet: 'محفظة إلكترونية' }[order.paymentMethod]}</div>
          {order.notes && <div className="rounded-lg bg-gold-light p-2">📝 {order.notes}</div>}
        </div>
      </div>

      {/* الأصناف */}
      <div className="card space-y-2 p-4 text-sm">
        {order.items.map((it, i) => (
          <div key={i} className="flex justify-between gap-2">
            <div>
              <b>{it.qty}× {it.name}</b>
              {it.options?.length > 0 && <div className="text-xs text-stone-500">{it.options.join(' • ')}</div>}
              {it.notes && <div className="text-xs text-gold-dark">📝 {it.notes}</div>}
            </div>
            <span>{formatPrice(it.qty * it.unitPrice)}</span>
          </div>
        ))}
        <hr />
        <div className="flex justify-between text-lg font-black"><span>المطلوب تحصيله</span><span className="text-brand">{formatPrice(order.total)}</span></div>
      </div>

      {/* الخطوات المنفذة وأوقاتها */}
      <div className="card space-y-1 p-4 text-sm">
        {flow.map((s, i) => (
          <div key={s.status} className={i <= idx ? 'font-bold text-green-700' : 'text-stone-400'}>
            {i <= idx ? '✔' : '○'} {s.label} {s.at && `— ${formatClock(s.at)}`}
          </div>
        ))}
        {order.courierPhone && <div className="pt-1">🛵 الطيار: <span dir="ltr">{order.courierPhone}</span></div>}
      </div>

      {error && <p className="rounded-xl bg-brand-light p-3 text-sm font-bold text-brand">{error}</p>}

      {/* الأزرار الكبيرة */}
      {closed ? (
        <div className={`rounded-2xl p-4 text-center font-black ${order.status === 'delivered' ? 'bg-green-100 text-green-700' : 'bg-stone-200 text-stone-600'}`}>
          {order.status === 'delivered' ? 'تم إغلاق الأوردر ✅ ونقاط الولاء اتضافت للعميل' : 'الأوردر ملغي'}
        </div>
      ) : (
        <div className="space-y-3">
          {/* رقم الطيار يظهر قبل خطوة "خرج مع الطيار" */}
          {delivery && next?.status === 'out_for_delivery' && (
            <input value={courier} onChange={(e) => setCourier(e.target.value)} inputMode="tel" dir="ltr" placeholder="رقم الطيار (اختياري)" className="input text-center" />
          )}
          {next && (
            <button onClick={() => update(next.status)} disabled={busy} className="btn-primary w-full !rounded-2xl !py-5 text-xl">
              {busy && <Loader2 className="h-5 w-5 animate-spin" />} {next.label}
            </button>
          )}
          <button onClick={() => update('cancelled')} disabled={busy} className="w-full rounded-2xl border-2 border-stone-300 py-3 font-bold text-stone-600 transition hover:bg-stone-200">
            ❌ إلغاء / غلق الطلب
          </button>
        </div>
      )}
    </div>
  );
}
