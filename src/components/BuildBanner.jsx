// ============================================================
// بانر "صمم رغيفك بنفسك" - بيفتح نافذة التخصيص مباشرة
// المنتج اللي بيفتح يتغير من storeConfig.buildBannerProductId
// ============================================================
import { Sparkles } from 'lucide-react';
import SmartImage from './SmartImage';
import { IMAGES } from '../config/images';
import { storeConfig } from '../config/storeConfig';
import { useStore } from '../context/StoreContext';

export default function BuildBanner() {
  const { menu, openCustomize } = useStore();
  const product = menu.products.find((p) => p.id === storeConfig.buildBannerProductId) || menu.products.find((p) => p.custom);

  return (
    <section id="build" className="mx-auto max-w-6xl px-4 pb-10">
      <div className="grid items-center gap-6 overflow-hidden rounded-3xl bg-gradient-to-l from-brand to-brand-dark text-white shadow-xl md:grid-cols-2">
        <div className="p-6 md:p-10">
          <span className="inline-flex items-center gap-1 rounded-full bg-gold px-3 py-1 text-sm font-black text-charcoal">
            <Sparkles className="h-4 w-4" /> جديد
          </span>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">صمم رغيفك بنفسك!</h2>
          <p className="mt-2 text-white/90">
            اختار العيش، الحجم، التسوية، مستوى الشطة، وزوّد اللي نفسك فيه: موتزاريلا، بسطرمة، هلابينو، لية ضاني... والسعر بيتحسب قدامك لحظة بلحظة.
          </p>
          <button onClick={() => product && openCustomize(product)} className="btn-gold mt-5 text-lg">
            ابدأ التصميم
          </button>
        </div>
        {/* ضع صورة رغيف حواوشي مقطوع بإضافات متنوعة */}
        <SmartImage
          src={IMAGES.banners.buildYourOwn}
          label="رغيف حواوشي مقطوع نصين بإضافات متنوعة (جبنة، هلابينو، بسطرمة)"
          size="1000x700"
          className="aspect-[4/3] md:h-full md:aspect-auto"
        />
      </div>
    </section>
  );
}
