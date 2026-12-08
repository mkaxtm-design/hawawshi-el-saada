// ============================================================
// مربع تتبع الأوردر السريع (داخل الـ Hero وفي صفحة التتبع)
// العميل يكتب رقم الموبايل أو رقم الأوردر ويروح لشاشة التتبع.
// ============================================================
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PackageSearch, Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function TrackBox({ initial = '' }) {
  const [q, setQ] = useState(initial);
  const navigate = useNavigate();
  const { activeOrder } = useStore();

  const submit = (e) => {
    e.preventDefault();
    const v = q.trim();
    if (v) navigate(`/track/${encodeURIComponent(v)}`);
  };

  return (
    <div className="rounded-2xl bg-white/95 p-4 shadow-lg ring-1 ring-stone-200">
      <div className="mb-2 flex items-center gap-2 font-bold">
        <PackageSearch className="h-5 w-5 text-brand" />
        تتبع طلبك
      </div>
      <form onSubmit={submit} className="flex gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="رقم الموبايل أو رقم الأوردر (HS-1001)"
          className="input !py-2.5 text-sm"
          inputMode="text"
          aria-label="رقم الموبايل أو رقم الأوردر"
        />
        <button className="btn-primary !px-4 !py-2.5" aria-label="بحث">
          <Search className="h-5 w-5" />
        </button>
      </form>
      {/* اختصار للأوردر النشط المحفوظ في المتصفح */}
      {activeOrder && (
        <button
          onClick={() => navigate(`/track/${activeOrder.orderNumber}`)}
          className="mt-2 w-full rounded-xl bg-gold-light px-3 py-2 text-sm font-bold text-gold-dark transition hover:brightness-95"
        >
          🔥 طلبك النشط #{activeOrder.orderNumber} - اضغط للمتابعة
        </button>
      )}
    </div>
  );
}
