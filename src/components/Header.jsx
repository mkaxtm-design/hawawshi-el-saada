// ============================================================
// الشريط العلوي الثابت (Sticky Header)
// يحتوي: اللوجو + اختيار المنطقة + زر تتبع طلبي + أيقونة السلة (العدد والإجمالي)
// ============================================================
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, PackageSearch, ShoppingBag } from 'lucide-react';
import Logo from './Logo';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/helpers';
import { goBackOrHome } from '../utils/scroll';

export default function Header() {
  const { zones, zoneId, setZoneId, cartCount, cartSubtotal, openCart, activeOrder } = useStore();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const inCategory = pathname.startsWith('/menu/'); // صفحة قسم: نظهر زر الرجوع

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2.5">
        <div className="flex items-center gap-2">
          {/* زر الرجوع (في صفحة القسم فقط) */}
          {inCategory && (
            <button
              onClick={() => goBackOrHome(navigate)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white ring-1 ring-stone-200 transition hover:ring-brand active:scale-95"
              aria-label="رجوع"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          )}
          {/* اللوجو */}
          <Link to="/" aria-label="الصفحة الرئيسية">
            <Logo size={40} />
          </Link>
        </div>

        <div className="flex items-center gap-2">
          {/* اختيار المنطقة (يحدد مصاريف التوصيل) */}
          <label className="hidden items-center gap-1 rounded-full bg-white px-3 py-1.5 text-sm ring-1 ring-stone-200 sm:flex">
            <MapPin className="h-4 w-4 text-brand" />
            <select
              value={zoneId}
              onChange={(e) => setZoneId(e.target.value)}
              className="cursor-pointer bg-transparent font-bold outline-none"
              aria-label="اختر منطقة التوصيل"
            >
              {zones.map((z) => (
                <option key={z.id} value={z.id}>
                  {z.name}
                </option>
              ))}
            </select>
          </label>

          {/* تتبع طلبي: لو في أوردر نشط يروح له مباشرة */}
          <button
            onClick={() => navigate(activeOrder ? `/track/${activeOrder.orderNumber}` : '/track')}
            className="relative flex items-center gap-1 rounded-full bg-white px-3 py-2 text-sm font-bold ring-1 ring-stone-200 transition hover:ring-brand"
          >
            <PackageSearch className="h-4 w-4 text-brand" />
            <span className="hidden sm:inline">تتبع طلبي</span>
            {activeOrder && <span className="absolute -top-1 -start-1 h-3 w-3 animate-pulse rounded-full bg-gold ring-2 ring-white" />}
          </button>

          {/* السلة */}
          <button
            onClick={openCart}
            className="flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-bold text-white shadow transition hover:bg-brand-dark active:scale-95"
            aria-label="فتح السلة"
          >
            <span className="relative">
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                // key={cartCount} بيخلي الأنيميشن يتكرر كل ما العدد يتغير
                <span
                  key={cartCount}
                  className="absolute -top-2 -end-2 flex h-5 min-w-5 animate-pop items-center justify-center rounded-full bg-gold px-1 text-xs font-black text-charcoal"
                >
                  {cartCount}
                </span>
              )}
            </span>
            <span className="hidden sm:inline">{cartCount > 0 ? formatPrice(cartSubtotal) : 'السلة'}</span>
          </button>
        </div>
      </div>

      {/* اختيار المنطقة على الموبايل */}
      <div className="border-t border-stone-100 px-4 py-1.5 sm:hidden">
        <label className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 text-brand" />
          <span className="text-stone-500">التوصيل إلى:</span>
          <select value={zoneId} onChange={(e) => setZoneId(e.target.value)} className="flex-1 bg-transparent font-bold outline-none">
            {zones.map((z) => (
              <option key={z.id} value={z.id}>
                {z.name}
              </option>
            ))}
          </select>
        </label>
      </div>
    </header>
  );
}
