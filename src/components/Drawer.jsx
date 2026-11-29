// ============================================================
// <Drawer /> - نافذة منزلقة عامة (تُستخدم في السلة وتخصيص الرغيف)
// على الموبايل: تطلع من تحت (Bottom Sheet) | على الشاشات الكبيرة: لوحة جانبية
// بتقفل بالضغط على الخلفية أو زر Esc.
// ============================================================
import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function Drawer({ open, onClose, title, children, footer }) {
  // قفل تمرير الصفحة الخلفية + إغلاق بـ Esc
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* الخلفية المعتمة */}
      <div className="absolute inset-0 animate-fade-in bg-charcoal/60" onClick={onClose} />

      {/* اللوحة */}
      <div className="absolute inset-x-0 bottom-0 flex max-h-[92vh] animate-slide-up flex-col rounded-t-3xl bg-cream shadow-2xl md:inset-y-0 md:bottom-auto md:left-0 md:right-auto md:max-h-none md:w-[440px] md:animate-slide-side md:rounded-none">
        <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
          <h2 className="text-lg font-black">{title}</h2>
          <button onClick={onClose} className="rounded-full p-2 transition hover:bg-stone-200" aria-label="إغلاق">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer && <div className="border-t border-stone-200 bg-white px-5 py-4">{footer}</div>}
      </div>
    </div>
  );
}
