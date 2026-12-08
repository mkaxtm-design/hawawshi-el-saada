// ============================================================
// قسم آراء العملاء
// بيعرض فقط التقييمات المعتمدة (is_approved = true) من جدول reviews.
// العميل يقيّم من شاشة التتبع بعد وصول الطلب، والأدمن يعتمد التقييم قبل ظهوره هنا.
// ============================================================
import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { fetchApprovedReviews } from '../services/dataService';
import { storeConfig } from '../config/storeConfig';
import { sampleReviews } from '../data/menuData';

export function Stars({ value, size = 'h-4 w-4' }) {
  return (
    <span className="inline-flex" aria-label={`${value} من 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`${size} ${n <= value ? 'fill-gold text-gold' : 'text-stone-300'}`} />
      ))}
    </span>
  );
}

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  useEffect(() => {
    fetchApprovedReviews().then((r) => setReviews(r.length || !storeConfig.showSampleReviews ? r : sampleReviews));
  }, []);

  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="section-title mb-5">آراء عملائنا 💛</h2>
        {reviews.length === 0 ? (
          <div className="rounded-2xl bg-cream p-8 text-center text-stone-600">
            <div className="mb-2 text-4xl">⭐</div>
            كن أول من يقيّمنا! بعد ما طلبك يوصل هتلاقي خانة التقييم في شاشة التتبع.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.id} className="card animate-fade-up p-4">
                <Stars value={r.rating} />
                {r.comment && <blockquote className="mt-2 text-stone-700">{r.comment}</blockquote>}
                <figcaption className="mt-3 text-sm font-bold text-stone-500">— {r.customer_name || 'عميل'}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
