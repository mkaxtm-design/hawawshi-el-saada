// ============================================================
// شريط الأقسام السريع: أيقونات دائرية بتتحرك أفقياً
// الضغط على قسم بيدخّلك صفحته مباشرة (/#/menu/:id) | "الكل" بينزّل لقائمة الأقسام
// ============================================================
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { scrollToId } from './Hero';
import { saveHomeScroll } from '../utils/scroll';

export default function CategoryBar() {
  const { menu } = useStore();
  const navigate = useNavigate();

  const go = (id) => {
    if (id === 'all') return scrollToId('menu');
    saveHomeScroll();
    return navigate(`/menu/${id}`);
  };

  return (
    <section className="border-y border-stone-200 bg-white">
      <div className="no-scrollbar mx-auto flex max-w-6xl gap-4 overflow-x-auto px-4 py-4">
        {[{ id: 'all', name: 'كل الأقسام', icon: '🍽️' }, ...menu.categories].map((c) => (
          <button key={c.id} onClick={() => go(c.id)} className="group flex w-20 shrink-0 flex-col items-center gap-1.5">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold-light text-3xl shadow-sm ring-2 ring-gold/40 transition duration-200 group-hover:-translate-y-1 group-hover:shadow-md group-active:scale-95">
              {c.icon}
            </span>
            <span className="text-center text-xs font-bold leading-tight text-stone-700">{c.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
