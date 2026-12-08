// ============================================================
// قسم الأكثر مبيعاً (Best Sellers)
// بيعرض المنتجات اللي فيها bestSeller: true في menuData.js
// ============================================================
import ProductCard from './ProductCard';
import { useStore } from '../context/StoreContext';

export default function BestSellers() {
  const { menu } = useStore();
  const best = menu.products.filter((p) => p.bestSeller);
  if (!best.length) return null;

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h2 className="section-title mb-5">🔥 الأكثر مبيعاً</h2>
      <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 lg:grid-cols-5">
        {best.map((p) => (
          <div key={p.id} className="w-60 shrink-0 md:w-auto">
            <ProductCard product={p} variant="card" />
          </div>
        ))}
      </div>
    </section>
  );
}
