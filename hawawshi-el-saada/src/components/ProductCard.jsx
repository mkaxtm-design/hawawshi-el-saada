// ============================================================
// عنصر المنيو (صنف واحد) بشكلين:
//   variant="row"  : صف داخل قسم المنيو (الاسم + المكونات + السعر + الأزرار)
//   variant="card" : كارت صغير لقسم الأكثر مبيعاً
// الصور: مفيش صور حالياً. لو أضفت صورة للصنف في src/config/images.js
// بتظهر تلقائياً بجانب الصنف (من غير أي تعديل هنا).
// ============================================================
import { Plus, SlidersHorizontal } from 'lucide-react';
import SmartImage from './SmartImage';
import { IMAGES } from '../config/images';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/helpers';

export default function ProductCard({ product, variant = 'row' }) {
  const { quickAdd, openCustomize } = useStore();

  // الشارات: "جديد" + الشارات المكتوبة في menuData
  const badges = (
    <>
      {product.isNew && <span className="rounded-full bg-gold px-2 py-0.5 text-xs font-black text-charcoal">جديد ✨</span>}
      {product.tags?.map((t) => (
        <span key={t} className="rounded-full bg-brand-light px-2 py-0.5 text-xs font-black text-brand">
          {t}
        </span>
      ))}
    </>
  );

  const buttons = (
    <div className="flex items-center gap-2">
      {product.custom && (
        <button onClick={() => openCustomize(product)} className="btn-outline !px-3 !py-1.5 text-sm">
          <SlidersHorizontal className="h-4 w-4" />
          ظبّط رغيفك
        </button>
      )}
      <button
        onClick={() => quickAdd(product)}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-white shadow transition hover:bg-brand-dark active:scale-90"
        aria-label={`أضف ${product.name} للسلة`}
        title="إضافة سريعة"
      >
        <Plus className="h-5 w-5" />
      </button>
    </div>
  );

  // صورة الصنف (لو موجودة فقط)
  const image = <SmartImage src={IMAGES.products[product.id]} label={product.name} className="h-16 w-16 shrink-0 rounded-xl" />;

  if (variant === 'card') {
    return (
      <article className="card flex h-full flex-col p-4 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
        <div className="mb-2 flex flex-wrap gap-1">{badges}</div>
        <h3 className="text-lg font-black">{product.name}</h3>
        {product.description && <p className="mt-1 flex-1 text-sm text-stone-500">{product.description}</p>}
        <div className="mt-3 flex flex-1 items-end justify-between gap-2">
          <span className="text-xl font-black text-brand">{formatPrice(product.price)}</span>
          {buttons}
        </div>
      </article>
    );
  }

  return (
    <article className="flex items-center gap-3 px-4 py-3 transition hover:bg-gold-light/40">
      {image}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <h3 className="font-black">{product.name}</h3>
          {badges}
        </div>
        {product.description && <p className="mt-0.5 text-sm text-stone-500">{product.description}</p>}
        <div className="mt-1 font-black text-brand">{formatPrice(product.price)}</div>
      </div>
      {buttons}
    </article>
  );
}
