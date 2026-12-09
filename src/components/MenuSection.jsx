// ============================================================
// قسم المنيو في الصفحة الرئيسية
// الأقسام معروضة كبطاقات مقفولة، والضغط على قسم بيدخّلك صفحته (/#/menu/:id).
// البحث: لما تكتب كلمة بتظهر نتايج الأصناف المطابقة بدل بطاقات الأقسام.
// ============================================================
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Search } from 'lucide-react';
import ProductCard from './ProductCard';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/helpers';
import { saveHomeScroll } from '../utils/scroll';

export default function MenuSection() {
  const { menu } = useStore();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const q = search.trim();

  // نتايج البحث (في الاسم أو المكونات)
  const results = q ? menu.products.filter((p) => p.name.includes(q) || (p.description || '').includes(q)) : [];

  // الدخول لصفحة قسم (بنحفظ مكان التمرير علشان نرجّعه عند الرجوع)
  const openCategory = (id) => {
    saveHomeScroll();
    navigate(`/menu/${id}`);
  };

  return (
    <section id="menu" className="mx-auto max-w-4xl scroll-mt-20 px-4 pb-12">
      <h2 className="section-title mb-4">المنيو</h2>

      <div className="relative mb-5">
        <Search className="pointer-events-none absolute start-3 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="دوّر على صنف... (مثال: سجق، تركي، بطاطس)"
          className="input ps-11"
        />
      </div>

      {q ? (
        results.length === 0 ? (
          <p className="rounded-2xl bg-white p-8 text-center text-stone-500">مفيش أصناف بالاسم ده 🤔 جرّب كلمة تانية.</p>
        ) : (
          <div className="card divide-y divide-stone-100 overflow-hidden">
            {results.map((p) => (
              <ProductCard key={p.id} product={p} variant="row" />
            ))}
          </div>
        )
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {menu.categories.map((cat) => {
            const list = menu.products.filter((p) => p.categoryId === cat.id);
            const minPrice = list.length ? Math.min(...list.map((p) => p.price)) : 0;
            return (
              <button
                key={cat.id}
                onClick={() => openCategory(cat.id)}
                className="card group flex items-center gap-4 p-4 text-start transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:ring-brand active:scale-[.98]"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold-light text-3xl ring-2 ring-gold/40">{cat.icon}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-black leading-tight">{cat.name}</span>
                  <span className="text-sm text-stone-500">
                    {list.length} صنف · من {formatPrice(minPrice)}
                  </span>
                </span>
                <ChevronLeft className="h-6 w-6 shrink-0 text-brand transition group-hover:-translate-x-1" />
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
