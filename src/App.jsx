// ============================================================
// التطبيق الرئيسي: المسارات (Routes) والتخطيط العام
// المسارات (كلها عبر HashRouter):
//   /#/                          الصفحة الرئيسية
//   /#/checkout                  إتمام الطلب
//   /#/track , /#/track/:query   تتبع الطلب (برقم الأوردر أو الموبايل)
//   /#/manage-order              قائمة طلبات المطعم (بدون هيدر/فوتر)
//   /#/manage-order/:orderId     تفاصيل طلب للمطعم
// ============================================================
import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import CustomizeDrawer from './components/CustomizeDrawer';
import { FloatingWhatsApp, MobileCartBar, Toast } from './components/FloatingUI';
import HomePage from './pages/HomePage';
import CheckoutPage from './pages/CheckoutPage';
import TrackPage from './pages/TrackPage';
import ManageOrderPage from './pages/ManageOrderPage';

// الرجوع لأعلى الصفحة عند تغيير المسار
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
}

// تخطيط الصفحات العامة (هيدر + محتوى + فوتر + نوافذ السلة والتخصيص)
function PublicLayout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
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
      <ScrollToTop />
      <Routes>
        {/* صفحة المطعم: مستقلة بدون هيدر الموقع */}
        <Route path="/manage-order" element={<ManageOrderPage />} />
        <Route path="/manage-order/:orderId" element={<ManageOrderPage />} />

        <Route path="/" element={<PublicLayout><HomePage /></PublicLayout>} />
        <Route path="/checkout" element={<PublicLayout><CheckoutPage /></PublicLayout>} />
        <Route path="/track" element={<PublicLayout><TrackPage /></PublicLayout>} />
        <Route path="/track/:query" element={<PublicLayout><TrackPage /></PublicLayout>} />

        {/* أي مسار غير معروف يرجع للرئيسية */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
