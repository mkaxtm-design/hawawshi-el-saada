// ============================================================
// الواجهة الرئيسية (Hero)
// يسار/يمين: العنوان + زر "اطلب دلوقتي" + مربع تتبع الأوردر
// الجهة الأخرى: فيديو صامت أو صورة Close-up (من src/config/images.js)
// ============================================================
import { Clock, Flame } from 'lucide-react';
import { ColorLogo } from './Logo';
import TrackBox from './TrackBox';
import { storeConfig } from '../config/storeConfig';
import { useStore } from '../context/StoreContext';
import { formatTimeAr } from '../utils/helpers';

// تمرير سلس لقسم داخل الصفحة (بدل روابط # لأن HashRouter يستخدمها للمسارات)
export const scrollToId = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

export default function Hero() {
  const { storeOpen } = useStore();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-light via-cream to-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-8 md:grid-cols-2 md:py-14">
        {/* ----- النص والأزرار ----- */}
        <div className="animate-fade-up">
          <span
            className={`mb-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold ${
              storeOpen ? 'bg-green-100 text-green-700' : 'bg-stone-200 text-stone-600'
            }`}
          >
            <Clock className="h-4 w-4" />
            {storeOpen ? 'مفتوح دلوقتي' : `مغلق - هنفتح الساعة ${formatTimeAr(storeConfig.hours.open)}`}
          </span>

          <h1 className="text-4xl font-black leading-tight md:text-5xl">
            أحسن <span className="text-brand">حواوشي</span> في ألف مسكن
            <span className="mr-2 inline-block animate-pop">😋</span>
          </h1>
          <p className="mt-3 max-w-md text-lg text-stone-600">
            لحمة بلدي طازجة، جبنة سايحة، وعيش مقرمش طالع من الفرن حالاً. {storeConfig.tagline}
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <button onClick={() => scrollToId('menu')} className="btn-primary text-lg">
              <Flame className="h-5 w-5" />
              اطلب دلوقتي
            </button>
            <button onClick={() => scrollToId('build')} className="btn-outline text-lg">
              صمم رغيفك بنفسك
            </button>
          </div>

          {/* مربع تتبع الأوردر السريع */}
          <div className="mt-6 max-w-md">
            <TrackBox />
          </div>
        </div>

        {/* ----- الفيديو / الصورة ----- */}
        <div className="relative flex animate-fade-up flex-col items-center" style={{ animationDelay: '.15s' }}>
          {/* اللوجو الملون (logo-hero.png) - المسار في src/config/images.js */}
          <ColorLogo className="h-56 md:h-80" />
          <span className="mt-2 rounded-full bg-gold px-4 py-1.5 text-sm font-black shadow-lg">
            خصم {storeConfig.offers.firstOrderPercent}% على أول طلب 🎁
          </span>
        </div>
      </div>
    </section>
  );
}
