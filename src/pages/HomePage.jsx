// ============================================================
// الصفحة الرئيسية: تجميع كل أقسام الموقع بالترتيب
// Hero ← المنيو (شريط الأقسام + الأصناف تحته) ← الأكثر مبيعاً ← بانر التخصيص ← الآراء ← قصتنا
// ============================================================
import Hero from '../components/Hero';
import BestSellers from '../components/BestSellers';
import BuildBanner from '../components/BuildBanner';
import MenuSection from '../components/MenuSection';
import Reviews from '../components/Reviews';
import About from '../components/About';

export default function HomePage() {
  return (
    <>
      <Hero />
      <MenuSection />
      <BestSellers />
      <BuildBanner />
      <Reviews />
      <About />
    </>
  );
}
