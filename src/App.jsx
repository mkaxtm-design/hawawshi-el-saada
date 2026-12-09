// ============================================================
// التطبيق الرئيسي: المسارات (Routes) والتخطيط العام
// المسارات (كلها عبر HashRouter):
//   /#/                          الصفحة الرئيسية (+ ستارة الافتتاح أول مرة)
//   /#/checkout                  إتمام الطلب
//   /#/track , /#/track/:query   تتبع الطلب (برقم الأوردر أو الموبايل)
//   /#/manage-order              قائمة طلبات المطعم (بدون هيدر/فوتر)
//   /#/manage-order/:orderId     تفاصيل طلب للمطعم
// ============================================================
import { useEffect, useState } from 'react';
import { Navigate, Outlet, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import CustomizeDrawer from './components/CustomizeDrawer';
import { FloatingWhatsApp, MobileCartBar, Toast } from './components/FloatingUI';
import HomePage from './pages/HomePage';
import CheckoutPage from './pages/CheckoutPage';
import TrackPage from './pages/TrackPage';
import ManageOrderPage from './pages/ManageOrderPage';
import Splash from './components/Splash';
import { useStore } from './context/StoreContext';
import { storeConfig } from './config/storeConfig';
import { session } from './utils/storage';
import { scrollToY, unlockScroll } from './utils/scroll';

// ---------- إدارة التمرير عند تغيير المسار ----------
// فك أي قفل تمرير عالق + تمرير فوري لأعلى (فوراً وبعد الرسم) بدون أنيميشن
function ScrollManager() {
  const { pathname } = useLocation();
  useEffect(() => {
    unlockScroll();
    scrollToY(0);
    const raf = requestAnimationFrame(() => scrollToY(0));
    return () => cancelAnimationFrame(raf);
  }, [pathname]);
  return null;
}

// ---------- ستارة الافتتاح (للعملاء فقط) ----------
// بتظهر مرة واحدة في الجلسة عند أول دخول على الرئيسية، والموقع ورا الستارة بيتحمّل عادي
const INTRO_KEY = 'hs_intro_seen';
function IntroGate() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { activeOrder } = useStore();
  const { intro } = storeConfig;
  const [show, setShow] = useState(() => intro.enabled && pathname === '/' && !(intro.oncePerSession && session.get(INTRO_KEY)));

  if (!show) return null;
  const finish = () => {
    session.set(INTRO_KEY, '1');
    setShow(false);
  };
  const track = () => {
    const id = activeOrder?.id || activeOrder?.orderNumber;
    navigate(id ? `/track/${id}` : '/track');
  };
  return <Splash onDone={finish} onTrack={track} />;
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
      <IntroGate />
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
