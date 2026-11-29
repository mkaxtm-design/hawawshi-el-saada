// ============================================================
// شريط الأقسام السريع: أيقونات دائرية بتتحرك أفقياً وبتفلتر المنيو
// activeCat = القسم المختار الحالي ('all' = الكل)
// ============================================================
import { useStore } from '../context/StoreContext';
import { scrollToId } from './Hero';

export default function CategoryBar({ activeCat, onSelect }) {
  const { menu } = useStore();
  const items = [{ id: 'all', name: 'الكل', icon: '🍽️' }, ...menu.categories];

  return (
    <section className="border-y border-stone-200 bg-white">
      <div className="no-scrollbar mx-auto flex max-w-6xl gap-4 overflow-x-auto px-4 py-4">
        {items.map((c) => {
          const active = activeCat === c.id;
          return (
            <button
              key={c.id}
              onClick={() => {
                onSelect(c.id);
                scrollToId('menu');
              }}
              className="group flex w-20 shrink-0 flex-col items-center gap-1.5"
            >
              <span
                className={`flex h-16 w-16 items-center justify-center rounded-full text-3xl shadow-sm ring-2 transition duration-200 group-hover:-translate-y-1 group-hover:shadow-md ${
                  active ? 'bg-brand text-white ring-brand' : 'bg-gold-light ring-gold/40'
                }`}
              >
                {c.icon}
              </span>
              <span className={`text-center text-xs font-bold leading-tight ${active ? 'text-brand' : 'text-stone-700'}`}>
                {/* نشيل الإيموجي المكرر من اسم القسم في الشريط */}
                {c.name.replace(/\s*[🔥]/u, '')}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
