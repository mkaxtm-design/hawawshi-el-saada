// ============================================================
// صفحة القسم  (/#/menu/:categoryId)
// - القسم اللي دخلت عليه بيكون مفتوح، وباقي الأقسام تحته/فوقه مقفولة (عناوين فقط).
// - الضغط على عنوان قسم تاني بيفتحه ويقفل القسم المفتوح (قسم واحد مفتوح دايماً)،
//   وبنمرّر الصفحة لبداية القسم الجديد تلقائياً.
// - الرجوع لقائمة الأقسام: زر الرجوع في الهيدر أو زر الرجوع في المتصفح.
// - السلة عامة (StoreContext) فبتفضل محفوظة وإنت بتنتقل بين الأقسام.
// - رابط الصفحة بيتحدث (replace) مع كل تبديل علشان زر الرجوع يرجّعك للرئيسية مباشرة.
// ============================================================
import { useEffect, useRef } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/helpers';
import { scrollToY } from '../utils/scroll';

export default function CategoryPage() {
  const { categoryId } = useParams();
  const { menu } = useStore();
  const navigate = useNavigate();
  const sectionRefs = useRef({}); // مرجع لكل قسم لحساب مكانه
  const firstRun = useRef(true); // أول دخول: تمرير فوري، بعدها: تمرير ناعم

  const exists = menu.categories.some((c) => c.id === categoryId);

  // تمرير بداية القسم المفتوح تحت الهيدر الثابت (عند الدخول وعند التبديل)
  useEffect(() => {
    if (!exists) return undefined;
    const run = () => {
      const el = sectionRefs.current[categoryId];
      if (!el) return;
      const headerH = document.querySelector('header')?.offsetHeight || 0;
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerH - 8);
      if (firstRun.current) scrollToY(top);
      else {
        try {
          window.scrollTo({ top, left: 0, behavior: 'smooth' });
        } catch {
          window.scrollTo(0, top);
        }
      }
      firstRun.current = false;
    };
    // مرتين requestAnimationFrame: نستنى القسم القديم يتقفل والجديد يتفتح وبعدين نحسب المكان
    let raf2;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(run);
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [categoryId, exists]);

  if (!exists) return <Navigate to="/" replace />;

  // فتح قسم تاني (replace: زر الرجوع يفضل يرجع للرئيسية)
  const openCategory = (id) => navigate(`/menu/${id}`, { replace: true });

  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <h1 className="mb-1 text-2xl font-black md:text-3xl">المنيو</h1>
      <p className="mb-5 text-sm text-stone-500">اضغط على أي قسم لفتحه، والقسم المفتوح بيتقفل تلقائياً.</p>

      <div className="space-y-3">
        {menu.categories.map((cat) => {
          const open = cat.id === categoryId;
          const list = menu.products.filter((p) => p.categoryId === cat.id);
          const minPrice = list.length ? Math.min(...list.map((p) => p.price)) : 0;
          return (
            <section
              key={cat.id}
              ref={(el) => {
                sectionRefs.current[cat.id] = el;
              }}
              className={`card overflow-hidden transition-shadow ${open ? 'shadow-md ring-2 ring-brand' : ''}`}
            >
              {/* عنوان القسم (زر الفتح) */}
              <button
                onClick={() => !open && openCategory(cat.id)}
                aria-expanded={open}
                aria-controls={`cat-${cat.id}`}
                className={`flex w-full items-center gap-3 px-4 py-4 text-start transition ${open ? 'bg-brand text-white' : 'hover:bg-gold-light/50'}`}
              >
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-2xl ${open ? 'bg-white/20' : 'bg-gold-light'}`}>{cat.icon}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-black leading-tight">{cat.name}</span>
                  <span className={`text-sm ${open ? 'text-white/80' : 'text-stone-500'}`}>
                    {list.length} صنف · من {formatPrice(minPrice)}
                  </span>
                </span>
                <ChevronDown className={`h-6 w-6 shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
              </button>

              {/* أصناف القسم (تظهر في القسم المفتوح فقط) */}
              {open && (
                <div id={`cat-${cat.id}`} className="animate-fade-in divide-y divide-stone-100">
                  {list.map((p) => (
                    <ProductCard key={p.id} product={p} variant="row" />
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
