// ============================================================
// نافذة "ظبّط رغيفك" (Customization Drawer)
// بتفتح فوق المنيو بدون مغادرة الصفحة. السعر بيتحدث لحظياً داخل زر "أضف للسلة".
// خيارات التخصيص وأسعارها من src/data/menuData.js (customizationGroups).
// ============================================================
import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import Drawer from './Drawer';
import { useStore } from '../context/StoreContext';
import { formatPrice, getDefaultSelection, makeCartKey, selectionExtra, selectionLabels } from '../utils/helpers';

// المحتوى الداخلي (منفصل عشان الحالة تتصفّر مع كل منتج جديد)
function CustomizeBody({ product }) {
  const { menu, addItem, closeCustomize } = useStore();
  const groups = menu.groups;

  const [sel, setSel] = useState(() => getDefaultSelection(groups)); // الاختيارات الحالية
  const [qty, setQty] = useState(1);
  const [notes, setNotes] = useState('');

  const unitPrice = product.price + selectionExtra(groups, sel); // السعر اللحظي للوحدة

  const choose = (g, id) => {
    if (g.type === 'multi') {
      const cur = sel[g.id] || [];
      setSel({ ...sel, [g.id]: cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id] });
    } else {
      setSel({ ...sel, [g.id]: id });
    }
  };

  const submit = () => {
    const labels = selectionLabels(groups, sel);
    addItem({
      key: makeCartKey(product.id, labels, notes),
      productId: product.id,
      name: product.name,
      unitPrice,
      qty,
      options: labels,
      notes: notes.trim(),
    });
    closeCustomize();
  };

  return (
    <>
      <div className="space-y-5">
        <p className="text-sm text-stone-500">{product.description}</p>

        {groups.map((g) => (
          <div key={g.id}>
            <h3 className="mb-2 font-black">{g.label}</h3>
            <div className="flex flex-wrap gap-2">
              {g.options.map((o) => {
                const active = g.type === 'multi' ? (sel[g.id] || []).includes(o.id) : sel[g.id] === o.id;
                return (
                  <button
                    key={o.id}
                    onClick={() => choose(g, o.id)}
                    className={`rounded-full px-4 py-2 text-sm font-bold transition active:scale-95 ${
                      active ? 'bg-brand text-white shadow' : 'bg-white ring-1 ring-stone-300 hover:ring-brand'
                    }`}
                  >
                    {o.label}
                    {o.price > 0 && <span className={`ms-1 text-xs ${active ? 'text-gold-light' : 'text-brand'}`}>+{o.price}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* ملاحظات للشيف */}
        <div>
          <h3 className="mb-2 font-black">ملاحظات للشيف 👨‍🍳</h3>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            maxLength={200}
            placeholder="مثال: من غير بصل، زيادة فلفل..."
            className="input"
          />
        </div>
      </div>

      {/* الكمية + زر الإضافة بالسعر اللحظي (ثابت أسفل النافذة) */}
      <div className="sticky -bottom-4 -mx-5 mt-5 flex items-center gap-3 border-t border-stone-200 bg-white px-5 py-4">
        <div className="flex items-center gap-2 rounded-full bg-stone-100 p-1">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="rounded-full bg-white p-2 shadow-sm" aria-label="تقليل">
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-6 text-center font-black">{qty}</span>
          <button onClick={() => setQty((q) => Math.min(20, q + 1))} className="rounded-full bg-white p-2 shadow-sm" aria-label="زيادة">
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <button onClick={submit} className="btn-primary flex-1">
          أضف للسلة · <span key={unitPrice * qty} className="inline-block animate-pop">{formatPrice(unitPrice * qty)}</span>
        </button>
      </div>
    </>
  );
}

export default function CustomizeDrawer() {
  const { customizing, closeCustomize } = useStore();
  return (
    <Drawer open={Boolean(customizing)} onClose={closeCustomize} title={customizing ? `ظبّط رغيفك: ${customizing.name}` : ''}>
      {customizing && <CustomizeBody key={customizing.id} product={customizing} />}
    </Drawer>
  );
}
