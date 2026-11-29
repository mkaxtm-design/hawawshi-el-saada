// ============================================================
// كارت المنتج (يُستخدم في الأكثر مبيعاً والمنيو الكامل)
//  - منتج قابل للتخصيص (custom): زر "ظبّط رغيفك" + زر إضافة سريعة بالاختيارات الافتراضية
//  - منتج عادي: زر "أضف" مباشر
// ============================================================
import { Plus, SlidersHorizontal } from 'lucide-react';
import SmartImage from './SmartImage';
import { IMAGES } from '../config/images';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/helpers';

export default function ProductCard({ product }) {
  const { quickAdd, openCustomize } = useStore();

  return (
    <article className="card group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative">
        {/* ضع صورة المنتج من src/config/images.js (products[id]) */}
        <SmartImage
          src={IMAGES.products[product.id]}
          label={`صورة ${product.name}`}
          size="800x600"
          className="aspect-[4/3]"
        />
        {/* الشارات: الأكثر طلباً / اختيار الشيف / حار */}
        {product.tags?.length > 0 && (
          <div className="absolute start-2 top-2 flex flex-wrap gap-1">
            {product.tags.map((t) => (
              <span key={t} className="rounded-full bg-white/95 px-2.5 py-0.5 text-xs font-black text-brand shadow">
                {t}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-lg font-black">{product.name}</h3>
        <p className="mt-1 flex-1 text-sm text-stone-500">{product.description}</p>

        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="leading-tight">
            {product.custom && <span className="block text-xs text-stone-400">يبدأ من</span>}
            <span className="text-xl font-black text-brand">{formatPrice(product.price)}</span>
          </div>

          <div className="flex items-center gap-2">
            {product.custom && (
              <button onClick={() => openCustomize(product)} className="btn-outline !px-3 !py-2 text-sm">
                <SlidersHorizontal className="h-4 w-4" />
                ظبّط رغيفك
              </button>
            )}
            <button
              onClick={() => quickAdd(product)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white shadow transition hover:bg-brand-dark active:scale-90"
              aria-label={`أضف ${product.name} للسلة`}
              title="إضافة سريعة"
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
