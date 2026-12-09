// ============================================================
// التطبيق الرئيسي: المسارات (Routes) والتخطيط العام
// المسارات (كلها عبر HashRouter):
//   /#/                          الصفحة الرئيسية (الأقسام مقفولة)
//   /#/menu/:categoryId          صفحة قسم (القسم مفتوح + باقي الأقسام تحته مقفولة)
//   /#/checkout                  إتمام الطلب
//   /#/track , /#/track/:query   تتبع الطلب (برقم الأوردر أو الموبايل)
//   /#/manage-order              قائمة طلبات المطعم (بدون هيدر/فوتر)
//   /#/manage-order/:orderId     تفاصيل طلب للمطعم
// ============================================================
import { useEffect } from 'react';
import { Navigate, Outlet, Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import CustomizeDrawer from './components/CustomizeDrawer';
import { FloatingWhatsApp, MobileCartBar, Toast } from './components/FloatingUI';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import CheckoutPage from './pages/CheckoutPage';
import TrackPage from './pages/TrackPage';
import ManageOrderPage from './pages/ManageOrderPage';
import { scrollToY, takeHomeScroll, unlockScroll } from './utils/scroll';

// ---------- إدارة التمرير عند تغيير المسار ----------
//  * أي انتقال: نفك قفل التمرير العالق أولاً.
//  * الدخول لصفحة جديدة: تمرير فوري لأعلى (مرتين: فوراً وبعد الرسم) بدون أنيميشن.
//  * الرجوع للرئيسية بزر الرجوع: نرجّع مكان التمرير اللي كان فيه العميل.
//  * صفحة القسم (/menu/...) بتتحكم في تمريرها بنفسها (CategoryPage).
function ScrollManager() {
  const { pathname } = useLocation();
  const navType = useNavigationType();

  useEffect(() => {
    unlockScroll();
    if (pathname.startsWith('/menu/')) return undefined; // CategoryPage يتولى الأمر

    const target = pathname === '/' && navType === 'POP' ? takeHomeScroll() : 0;
    scrollToY(target);
    const raf = requestAnimationFrame(() => scrollToY(target));
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return null;
}

// ---------- التخطيط العام (Layout Route) ----------
// بيتركّب مرة واحدة ويفضل ثابت بين الصفحات العامة (الهيدر والنوافذ ما بتتعادش)،
// والصفحات بتتعرض مكان <Outlet />
function PublicLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <CustomizeDrawer />
      <MobileCartBar />
      <FloatingWhatsApp />
      <Toast />
    </>
  );
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        {/* صفحات المطعم: مستقلة بدون هيدر الموقع */}
        <Route path="/manage-order" element={<ManageOrderPage />} />
        <Route path="/manage-order/:orderId" element={<ManageOrderPage />} />

        {/* الصفحات العامة تحت تخطيط واحد */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu/:categoryId" element={<CategoryPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/track" element={<TrackPage />} />
          <Route path="/track/:query" element={<TrackPage />} />
        </Route>

        {/* أي مسار غير معروف يرجع للرئيسية */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
