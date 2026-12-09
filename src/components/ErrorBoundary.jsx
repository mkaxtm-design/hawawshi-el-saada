// ============================================================
// شبكة أمان: لو حصل أي خطأ غير متوقع في أي شاشة، بدل الشاشة الفاضية
// بنعرض رسالة واضحة مع زر إعادة المحاولة (ومسح البيانات المحفوظة لو لزم).
// ============================================================
import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error) {
    // بيظهر في الكونسول (F12) علشان تعرف سبب المشكلة
    console.error('[حواوشي السعادة] خطأ في الصفحة:', error);
  }

  // مسح كل ما حفظه الموقع في المتصفح ثم إعادة التحميل
  reset = () => {
    try {
      Object.keys(localStorage)
        .filter((k) => k.startsWith('hs_'))
        .forEach((k) => localStorage.removeItem(k));
    } catch {
      /* التخزين غير متاح - مفيش حاجة نمسحها */
    }
    window.location.reload();
  };

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', padding: 24, textAlign: 'center', maxWidth: 420, margin: '60px auto' }}>
        <div style={{ fontSize: 56 }}>🥖</div>
        <h1 style={{ fontSize: 22, fontWeight: 800, margin: '12px 0' }}>حصلت مشكلة في تحميل الصفحة</h1>
        <p style={{ color: '#57534e', marginBottom: 16 }}>جرّب تعمل تحديث للصفحة. ولو المشكلة فضلت امسح البيانات المحفوظة وجرّب تاني.</p>
        <button onClick={() => window.location.reload()} style={{ background: '#C81E1E', color: '#fff', border: 0, borderRadius: 999, padding: '12px 24px', fontWeight: 700, marginInlineEnd: 8 }}>
          تحديث الصفحة
        </button>
        <button onClick={this.reset} style={{ background: '#fff', color: '#C81E1E', border: '2px solid #C81E1E', borderRadius: 999, padding: '10px 20px', fontWeight: 700 }}>
          مسح البيانات وإعادة التحميل
        </button>
      </div>
    );
  }
}
