// ============================================================
// قسم المنيو: شريط دوائر الأقسام الأفقي + الأصناف تحته مباشرة
//  - الضغط على قسم: بيفتح أصنافه تحت الشريط.
//  - الضغط على قسم تاني: بيتفتح مكان القسم اللي قبله.
//  - الضغط على القسم المفتوح (في الشريط أو على عنوانه فوق الأصناف): بيقفله.
// ============================================================
import { useState } from 'react';
import { ChevronUp } from 'lucide-react';
import ProductCard from './ProductCard';
import { useStore } from '../context/StoreContext';

export default function MenuSection() {
  const { menu } = useStore();
  const [openId, setOpenId] = useState(null);
  const active = menu.categories.find((c) => c.id === openId);
  const items = active ? menu.products.filter((p) => p.categoryId === active.id) : [];

  const toggle = (id) => setOpenId((cur) => (cur === id ? null : id));

  return (
    <section id="menu" className="scroll-mt-16 border-y border-stone-200 bg-white">
      <div className="mx-auto max-w-4xl px-4 pb-6 pt-5">
        <h2 className="section-title mb-3">المنيو</h2>

        {/* شريط الأقسام الأفقي */}
        <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 py-2" role="tablist" aria-label="أقسام المنيو">
          {menu.categories.map((c) => {
            const on = c.id === openId;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => toggle(c.id)}
                className="group flex w-20 shrink-0 flex-col items-center gap-1.5"
              >
                <span
                  className={`flex h-16 w-16 items-center justify-center rounded-full text-3xl shadow-sm transition duration-200 group-active:scale-95 ${
                    on ? 'bg-brand ring-4 ring-brand/25' : 'bg-gold-light ring-2 ring-gold/40 group-hover:-translate-y-1 group-hover:shadow-md'
                  }`}
                >
                  {c.icon}
                </span>
                <span className={`text-center text-xs font-bold leading-tight ${on ? 'text-brand' : 'text-stone-700'}`}>{c.name}</span>
              </button>
            );
          })}
        </div>

        {/* أصناف القسم المفتوح (key بيعيد الأنيميشن عند تبديل القسم) */}
        {active && (
          <div key={active.id} className="mt-3 animate-fade-up">
            <button
              type="button"
              onClick={() => setOpenId(null)}
              className="mb-2 flex w-full items-center justify-between rounded-xl bg-brand px-4 py-3 text-white transition active:scale-[.99]"
              aria-label={`إغلاق قسم ${active.name}`}
            >
              <span className="flex items-center gap-2 text-lg font-black">
                <span className="text-2xl">{active.icon}</span> {active.name}
              </span>
              <span className="flex items-center gap-1 text-xs font-bold opacity-90">
                اقفل <ChevronUp className="h-5 w-5" />
              </span>
            </button>
            <div className="card divide-y divide-stone-100 overflow-hidden">
              {items.map((p) => (
                <ProductCard key={p.id} product={p} variant="row" />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
