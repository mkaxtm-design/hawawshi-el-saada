// ============================================================
// شاشة تتبع الطلب  (/#/track  و  /#/track/:query)
// query = رقم الأوردر (HS-1001) أو رقم الموبايل.
// بتتحدث تلقائياً كل كام ثانية (storeConfig.trackingPollSeconds).
// بتعرض: الحالة المباشرة، الأصناف، الأوقات، رقم الطيار، وتقييم بعد الوصول.
// ============================================================
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MessageCircle, PhoneCall, Star } from 'lucide-react';
import TrackBox from '../components/TrackBox';
import { storeConfig } from '../config/storeConfig';
import { useStore } from '../context/StoreContext';
import { submitReview, trackOrder } from '../services/dataService';
import { formatClock, formatPrice, friendlyError, isFinalStatus } from '../utils/helpers';

export default function TrackPage() {
  const { query } = useParams();
  const q = query ? decodeURIComponent(query) : '';
  const { activeOrder, clearActiveOrder } = useStore();

  const [order, setOrder] = useState(undefined); // undefined = بيحمّل | null = مش موجود
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewDone, setReviewDone] = useState(false);
  const [reviewError, setReviewError] = useState('');

  // التحديث التلقائي (Polling) - بيقف لما الأوردر يتقفل
  useEffect(() => {
    if (!q) return undefined;
    let stop = false;
    let timer;
    const load = async () => {
      try {
        const o = await trackOrder(q);
        if (stop) return;
        setOrder(o);
        if (o && isFinalStatus(o.status)) clearInterval(timer);
      } catch {
        if (!stop) setOrder(null);
      }
    };
    setOrder(undefined);
    load();
    timer = setInterval(load, storeConfig.trackingPollSeconds * 1000);
    return () => {
      stop = true;
      clearInterval(timer);
    };
  }, [q]);

  // لما الأوردر يخلص (وصل/اتلغى) نشيله من "الأوردر النشط" المحفوظ في المتصفح
  useEffect(() => {
    if (order && isFinalStatus(order.status) && activeOrder?.orderNumber === order.orderNumber) clearActiveOrder();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [order?.status]);

  const sendReview = async () => {
    setReviewError('');
    try {
      await submitReview({ orderNumber: order.orderNumber, rating, comment: comment.trim() });
      setReviewDone(true);
    } catch (e) {
      setReviewError(friendlyError(e));
    }
  };

  // ---------- صفحة البحث (بدون رقم) ----------
  if (!q) {
    return (
      <div className="mx-auto max-w-md px-4 py-12">
        <h1 className="mb-4 text-3xl font-black">تتبع طلبك 📦</h1>
        <TrackBox />
        {activeOrder && (
          <Link to={`/track/${activeOrder.orderNumber}`} className="btn-gold mt-4 w-full">
            تابع طلبك النشط #{activeOrder.orderNumber}
          </Link>
        )}
      </div>
    );
  }
  if (order === undefined) return <div className="py-24 text-center text-stone-500">جاري تحميل طلبك... 🥖</div>;
  if (order === null) {
    return (
      <div className="mx-auto max-w-md px-4 py-12">
        <h1 className="mb-2 text-2xl font-black">مش لاقيين الطلب ده 🤔</h1>
        <p className="mb-4 text-stone-600">اتأكد من رقم الأوردر (مثال HS-1001) أو رقم الموبايل اللي طلبت بيه.</p>
        <TrackBox initial={q} />
      </div>
    );
  }

  // ---------- خطوات الحالة ----------
  const delivery = order.fulfillmentType === 'delivery';
  const steps = [
    { status: 'received', icon: '✅', label: 'تم الاستلام', at: order.receivedAt },
    { status: 'in_oven', icon: '🔥', label: 'في الفرن', at: order.inOvenAt },
    { status: 'out_for_delivery', icon: '🛵', label: delivery ? 'خرج مع الطيار' : 'جاهز للاستلام', at: order.outAt },
    { status: 'delivered', icon: '🎉', label: delivery ? 'وصل' : 'تم الاستلام', at: order.deliveredAt },
  ];
  const current = steps.findIndex((s) => s.status === order.status); // -1 = لسه في انتظار المطعم
  const cancelled = order.status === 'cancelled';
  const waiting = order.status === 'new';

  return (
    <div className="mx-auto max-w-2xl space-y-4 px-4 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black">طلب #{order.orderNumber}</h1>
        <span className="text-sm text-stone-500">بيتحدث تلقائياً 🔄</span>
      </div>

      {/* لو الواتساب ماتفتحش: زر بديل لإرسال الطلب */}
      {waiting && activeOrder?.orderNumber === order.orderNumber && activeOrder.waUrl && (
        <a href={activeOrder.waUrl} target="_blank" rel="noreferrer" className="btn-primary w-full !bg-green-600 hover:!bg-green-700">
          <MessageCircle className="h-5 w-5" /> لو الواتساب ماتفتحش اضغط هنا لإرسال الطلب للمطعم
        </a>
      )}

      {cancelled && <div className="rounded-2xl bg-brand-light p-4 font-bold text-brand">تم إلغاء الطلب. لو في مشكلة كلمنا على واتساب.</div>}
      {waiting && <div className="animate-pulse rounded-2xl bg-gold-light p-4 font-bold text-gold-dark">تم إرسال طلبك ⏳ في انتظار تأكيد المطعم...</div>}

      {/* شريط الحالة المباشر */}
      {!cancelled && (
        <div className="card p-5">
          <ol className="relative grid grid-cols-4 gap-1 text-center">
            {steps.map((s, i) => {
              const done = i <= current;
              return (
                <li key={s.status} className="relative flex flex-col items-center">
                  {/* الخط الواصل بين الخطوات */}
                  {i > 0 && <span className={`absolute end-1/2 top-5 -z-0 h-1 w-full ${i <= current ? 'bg-green-500' : 'bg-stone-200'}`} />}
                  <span
                    className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full text-lg transition ${
                      done ? 'bg-green-500 text-white' : 'bg-stone-200'
                    } ${i === current && current < 3 ? 'animate-pulse ring-4 ring-green-200' : ''}`}
                  >
                    {s.icon}
                  </span>
                  <span className={`mt-2 text-xs font-bold ${done ? 'text-green-700' : 'text-stone-400'}`}>{s.label}</span>
                  {s.at && <span className="text-[11px] text-stone-500">{formatClock(s.at)}</span>}
                </li>
              );
            })}
          </ol>
        </div>
      )}

      {/* الأوقات */}
      <div className="card grid grid-cols-3 gap-2 p-4 text-center text-sm">
        <div>
          <div className="text-stone-500">وقت الطلب</div>
          <div className="font-black">{formatClock(order.createdAt)}</div>
        </div>
        <div>
          <div className="text-stone-500">وقت الاستلام/التجهيز</div>
          <div className="font-black">{order.receivedAt ? formatClock(order.receivedAt) : '—'}</div>
        </div>
        <div>
          <div className="text-stone-500">{order.deliveredAt ? 'وقت التوصيل' : 'التوصيل تقريباً'}</div>
          <div className="font-black">{formatClock(order.deliveredAt || order.estimatedDeliveryAt) || '—'}</div>
        </div>
      </div>

      {/* رقم الطيار مع زر اتصال */}
      {delivery && order.courierPhone && !isFinalStatus(order.status) && (
        <a href={`tel:${order.courierPhone}`} className="btn-primary w-full">
          <PhoneCall className="h-5 w-5" /> اتصل بالطيار: <span dir="ltr">{order.courierPhone}</span>
        </a>
      )}

      {/* تفاصيل الأصناف */}
      <div className="card space-y-2 p-4">
        <h2 className="font-black">تفاصيل الطلب</h2>
        {order.items.map((it, i) => (
          <div key={i} className="flex justify-between gap-2 text-sm">
            <div>
              {it.qty}× {it.name}
              {it.options?.length > 0 && <div className="text-xs text-stone-500">{it.options.join(' • ')}</div>}
              {it.notes && <div className="text-xs text-gold-dark">📝 {it.notes}</div>}
            </div>
            <span className="font-bold">{formatPrice(it.qty * it.unitPrice)}</span>
          </div>
        ))}
        <hr className="border-stone-200" />
        {order.discountTotal > 0 && <div className="flex justify-between text-sm text-green-700"><span>الخصم</span><span>-{formatPrice(order.discountTotal)}</span></div>}
        {order.pointsDiscount > 0 && <div className="flex justify-between text-sm text-green-700"><span>خصم النقاط</span><span>-{formatPrice(order.pointsDiscount)}</span></div>}
        {delivery && <div className="flex justify-between text-sm"><span>التوصيل</span><span>{formatPrice(order.deliveryFee)}</span></div>}
        <div className="flex justify-between text-lg font-black"><span>الإجمالي</span><span className="text-brand">{formatPrice(order.total)}</span></div>
      </div>

      {/* تقييم سريع بعد الوصول */}
      {order.status === 'delivered' && !order.reviewed && !reviewDone && (
        <div className="card space-y-3 p-4">
          <h2 className="font-black">كان طعمه عامل إزاي؟ 😋</h2>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} onClick={() => setRating(n)} aria-label={`${n} نجوم`} className="transition active:scale-90">
                <Star className={`h-8 w-8 ${n <= rating ? 'fill-gold text-gold' : 'text-stone-300'}`} />
              </button>
            ))}
          </div>
          <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={2} maxLength={300} placeholder="اكتب رأيك (اختياري)" className="input" />
          {reviewError && <p className="text-sm font-bold text-brand">{reviewError}</p>}
          <button onClick={sendReview} className="btn-primary w-full">إرسال التقييم</button>
        </div>
      )}
      {(reviewDone || (order.status === 'delivered' && order.reviewed)) && (
        <div className="rounded-2xl bg-green-50 p-4 text-center font-bold text-green-700">شكراً على تقييمك 💛 هيظهر في الموقع بعد المراجعة.</div>
      )}

      <Link to="/" className="btn-outline w-full">اطلب تاني 🥖</Link>
    </div>
  );
}
