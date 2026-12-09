// ============================================================
// نافذة السلة (Cart Drawer)
// تحتوي: الأصناف + الكمية + شريط البيع الذكي "كمل أكلتك" + المجموع + زر إتمام الطلب
// ============================================================
import { useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import Drawer from './Drawer';
import { storeConfig } from '../config/storeConfig';
import { useStore } from '../context/StoreContext';
import { formatPrice, formatTimeAr } from '../utils/helpers';
import { unlockScroll } from '../utils/scroll';

export default function CartDrawer() {
  const { cartOpen, closeCart, cart, cartSubtotal, changeQty, removeItem, menu, quickAdd, storeOpen } = useStore();
  const navigate = useNavigate();

  // اقتراحات "كمل أكلتك": المنتجات غير الموجودة في السلة
  const upsell = storeConfig.upsellIds
    .map((id) => menu.products.find((p) => p.id === id))
    .filter((p) => p && !cart.some((i) => i.productId === p.id));

  // نقفل السلة ونفك قفل التمرير الأول، وبعدها بمهلة بسيطة ننتقل للدفع
  // (علشان كروم الموبايل يخلّص إغلاق النافذة قبل تغيير المسار)
  const checkout = () => {
    closeCart();
    unlockScroll();
    setTimeout(() => navigate('/checkout'), 60);
  };

  const footer =
    cart.length > 0 ? (
      <div className="space-y-3">
        <div className="flex justify-between text-lg font-black">
          <span>المجموع</span>
          <span className="text-brand">{formatPrice(cartSubtotal)}</span>
        </div>
        {/* خارج المواعيد: الزر يتحول لـ "هنفتح الساعة ..." ويتعطل */}
        <button onClick={checkout} disabled={!storeOpen} className="btn-primary w-full text-lg">
          {storeOpen ? 'إتمام الطلب' : `هنفتح الساعة ${formatTimeAr(storeConfig.hours.open)}`}
        </button>
        <p className="text-center text-xs text-stone-500">السلة بتتحفظ {storeConfig.cartSessionMinutes} دقيقة من آخر تعديل</p>
      </div>
    ) : null;

  return (
    <Drawer open={cartOpen} onClose={closeCart} title="سلتك 🛒" footer={footer}>
      {cart.length === 0 ? (
        <div className="py-16 text-center text-stone-500">
          <div className="mb-3 text-5xl">🥖</div>
          السلة فاضية.. ابدأ بأول رغيف!
        </div>
      ) : (
        <div className="space-y-3">
          {cart.map((item) => (
            <div key={item.key} className="card animate-fade-in p-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-black">{item.name}</div>
                  {item.options?.length > 0 && <div className="mt-0.5 text-xs text-stone-500">{item.options.join(' • ')}</div>}
                  {item.notes && <div className="mt-0.5 text-xs text-gold-dark">📝 {item.notes}</div>}
                </div>
                <button onClick={() => removeItem(item.key)} className="p-1 text-stone-400 transition hover:text-brand" aria-label="حذف">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <div className="flex items-center gap-2 rounded-full bg-stone-100 p-1">
                  <button onClick={() => changeQty(item.key, -1)} className="rounded-full bg-white p-1.5 shadow-sm" aria-label="تقليل">
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-5 text-center text-sm font-black">{item.qty}</span>
                  <button onClick={() => changeQty(item.key, 1)} className="rounded-full bg-white p-1.5 shadow-sm" aria-label="زيادة">
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
                <span className="font-black text-brand">{formatPrice(item.unitPrice * item.qty)}</span>
              </div>
            </div>
          ))}

          {/* البيع الذكي: كمل أكلتك */}
          {upsell.length > 0 && (
            <div className="rounded-2xl bg-gold-light p-3">
              <div className="mb-2 font-black">كمّل أكلتك 😋</div>
              <div className="no-scrollbar flex gap-2 overflow-x-auto">
                {upsell.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => quickAdd(p)}
                    className="shrink-0 rounded-xl bg-white px-3 py-2 text-start text-sm shadow-sm transition hover:shadow active:scale-95"
                  >
                    <div className="font-bold">{p.name}</div>
                    <div className="text-xs text-brand">+ {formatPrice(p.price)}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </Drawer>
  );
}
