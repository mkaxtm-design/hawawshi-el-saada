// ============================================================
// الصفحة الرئيسية: تجميع كل أقسام الموقع بالترتيب
// Hero ← شريط الأقسام ← الأكثر مبيعاً ← بانر التخصيص ← المنيو (أقسام مقفولة) ← الآراء ← قصتنا
// ============================================================
import Hero from '../components/Hero';
import CategoryBar from '../components/CategoryBar';
import BestSellers from '../components/BestSellers';
import BuildBanner from '../components/BuildBanner';
import MenuSection from '../components/MenuSection';
import Reviews from '../components/Reviews';
import About from '../components/About';

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryBar />
      <BestSellers />
      <BuildBanner />
      <MenuSection />
      <Reviews />
      <About />
    </>
  );
}
