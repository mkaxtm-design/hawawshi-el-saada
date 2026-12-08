// ============================================================
// الصفحة الرئيسية: تجميع كل أقسام الموقع بالترتيب
// Hero ← شريط الأقسام ← الأكثر مبيعاً ← بانر التخصيص ← المنيو ← الآراء ← قصتنا
// حالة الفلترة (القسم والبحث) محفوظة هنا وبتتمرر للمكونات.
// ============================================================
import { useState } from 'react';
import Hero from '../components/Hero';
import CategoryBar from '../components/CategoryBar';
import BestSellers from '../components/BestSellers';
import BuildBanner from '../components/BuildBanner';
import MenuSection from '../components/MenuSection';
import Reviews from '../components/Reviews';
import About from '../components/About';

export default function HomePage() {
  const [activeCat, setActiveCat] = useState('all'); // القسم المختار
  const [search, setSearch] = useState(''); // نص البحث

  return (
    <>
      <Hero />
      <CategoryBar activeCat={activeCat} onSelect={setActiveCat} />
      <BestSellers />
      <BuildBanner />
      <MenuSection activeCat={activeCat} onSelectCat={setActiveCat} search={search} onSearch={setSearch} />
      <Reviews />
      <About />
    </>
  );
}
