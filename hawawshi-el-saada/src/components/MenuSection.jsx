// ============================================================
// قسم المنيو الكامل: كل قسم (كاتيجوري) في صندوق منفصل بعنوان واضح
// الفلترة: "الكل" يعرض كل الأقسام، واختيار قسم يعرضه لوحده | + بحث بسيط
// activeCat و search بييجوا من الصفحة الرئيسية (HomePage)
// ============================================================
import { Search } from 'lucide-react';
import ProductCard from './ProductCard';
import { useStore } from '../context/StoreContext';

export default function MenuSection({ activeCat, onSelectCat, search, onSearch }) {
  const { menu } = useStore();
  const q = search.trim();

  // فلترة المنتجات بالقسم والبحث (في الاسم أو المكونات)
  const visible = menu.products.filter(
    (p) =>
      (activeCat === 'all' || p.categoryId === activeCat) &&
      (!q || p.name.includes(q) || (p.description || '').includes(q))
  );

  return (
    <section id="menu" className="mx-auto max-w-4xl scroll-mt-28 px-4 pb-12">
      <h2 className="section-title mb-4">المنيو</h2>

      {/* البحث + أزرار الأقسام (ثابتة أثناء التمرير) */}
      <div className="sticky top-[60px] z-20 -mx-4 mb-6 space-y-3 bg-cream/95 px-4 py-3 backdrop-blur sm:top-[56px]">
        <div className="relative">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400" />
          <input
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="دوّر على صنف... (مثال: سجق، تركي، بطاطس)"
            className="input ps-11"
          />
        </div>
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {[{ id: 'all', name: 'الكل' }, ...menu.categories].map((c) => (
            <button
              key={c.id}
              onClick={() => onSelectCat(c.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold transition ${
                activeCat === c.id ? 'bg-brand text-white shadow' : 'bg-white ring-1 ring-stone-200 hover:ring-brand'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="rounded-2xl bg-white p-8 text-center text-stone-500">مفيش أصناف بالاسم ده 🤔 جرّب كلمة تانية.</p>
      ) : (
        <div className="space-y-6">
          {/* كل قسم في صندوق مستقل */}
          {menu.categories.map((cat) => {
            const list = visible.filter((p) => p.categoryId === cat.id);
            if (!list.length) return null;
            return (
              <div key={cat.id} className="card overflow-hidden">
                <div className="flex items-center justify-between bg-brand px-4 py-3 text-white">
                  <h3 className="flex items-center gap-2 text-lg font-black">
                    <span className="text-2xl">{cat.icon}</span> {cat.name}
                  </h3>
                  <span className="rounded-full bg-white/20 px-3 py-0.5 text-sm font-bold">{list.length} صنف</span>
                </div>
                <div className="divide-y divide-stone-100">
                  {list.map((p) => (
                    <ProductCard key={p.id} product={p} variant="row" />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
