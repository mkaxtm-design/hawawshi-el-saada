// ============================================================
// قسم المنيو الكامل: فلترة بالأقسام + بحث بسيط
// activeCat و search بييجوا من الصفحة الرئيسية (HomePage)
// ============================================================
import { Search } from 'lucide-react';
import ProductCard from './ProductCard';
import { useStore } from '../context/StoreContext';

export default function MenuSection({ activeCat, onSelectCat, search, onSearch }) {
  const { menu } = useStore();
  const q = search.trim();

  // فلترة المنتجات بالقسم والبحث (في الاسم أو الوصف)
  const visible = menu.products.filter(
    (p) =>
      (activeCat === 'all' || p.categoryId === activeCat) &&
      (!q || p.name.includes(q) || (p.description || '').includes(q))
  );

  return (
    <section id="menu" className="mx-auto max-w-6xl scroll-mt-28 px-4 pb-12">
      <h2 className="section-title mb-4">المنيو الكامل</h2>

      {/* البحث + أزرار الأقسام */}
      <div className="mb-6 space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400" />
          <input
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="دوّر على صنف... (مثال: جبنة، سجق، بطاطس)"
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
      ) : activeCat === 'all' && !q ? (
        // عرض الكل: مجمّع بعنوان لكل قسم
        menu.categories.map((cat) => {
          const list = visible.filter((p) => p.categoryId === cat.id);
          if (!list.length) return null;
          return (
            <div key={cat.id} className="mb-8">
              <h3 className="mb-3 text-xl font-black text-brand">{cat.name}</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          );
        })
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
