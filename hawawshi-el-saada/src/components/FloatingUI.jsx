// ============================================================
// عناصر عائمة: زر "اطلب بالواتساب" + شريط السلة على الموبايل + رسالة Toast
// ============================================================
import { MessageCircle, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice, whatsappUrl } from '../utils/helpers';

// زر واتساب عائم للتواصل المباشر (أسفل اليسار)
export function FloatingWhatsApp() {
  const { cartCount } = useStore();
  return (
    <a
      href={whatsappUrl('أهلاً حواوشي السعادة، عايز أطلب 🥖')}
      target="_blank"
      rel="noreferrer"
      aria-label="اطلب بالواتساب"
      // لو شريط السلة ظاهر على الموبايل نرفع الزر فوقه
      className={`fixed start-4 z-30 flex items-center gap-2 rounded-full bg-green-600 px-4 py-3 font-bold text-white shadow-xl transition hover:bg-green-700 active:scale-95 ${
        cartCount > 0 ? 'bottom-20 md:bottom-5' : 'bottom-5'
      }`}
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">اطلب بالواتساب</span>
    </a>
  );
}

// شريط السلة السفلي (موبايل فقط) يظهر لما السلة فيها أصناف
export function MobileCartBar() {
  const { cartCount, cartSubtotal, openCart } = useStore();
  if (cartCount === 0) return null;
  return (
    <button
      onClick={openCart}
      className="fixed inset-x-3 bottom-3 z-30 flex animate-fade-up items-center justify-between rounded-2xl bg-brand px-5 py-3.5 font-black text-white shadow-2xl md:hidden"
    >
      <span className="flex items-center gap-2">
        <ShoppingBag className="h-5 w-5" /> عرض السلة ({cartCount})
      </span>
      <span>{formatPrice(cartSubtotal)}</span>
    </button>
  );
}

// رسالة صغيرة "تمت الإضافة"
export function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 top-20 z-[60] flex justify-center px-4">
      <div className="animate-fade-up rounded-full bg-charcoal px-5 py-2.5 text-sm font-bold text-white shadow-xl">{toast}</div>
    </div>
  );
}
