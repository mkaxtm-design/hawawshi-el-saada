// ============================================================
// شاشة الستارة الافتتاحية (للعملاء فقط)
//  - صفحة سوداء + ستارة حمراء عليها اللوجو + يد جاهزة تشد حبل الستارة.
//  - الستارة بتفتح بطريقتين: بالضغط (على الزر أو على الحبل)، أو لوحدها بعد
//    storeConfig.intro.autoOpenSeconds ثانية.
//  - عند الفتح: الستارة تتزحزح للجانبين والخلفية السودا بتتلاشى تدريجياً فالموقع "بينور" بسلاسة.
//  - زر "تتبع طلبك" جنب الستارة: بيدخّل العميل على تتبع طلبه مباشرة.
//  - بتتعرض من PublicLayout فقط (صفحات المطعم /manage-order مفيهاش ستارة).
// التنسيقات في Splash.css | الإعدادات في storeConfig.intro | اللوجو: logo-intro.png (أو logo-mono.png)
// ============================================================
import { useCallback, useEffect, useRef, useState } from 'react';
import { PackageSearch } from 'lucide-react';
import Logo from './Logo';
import { storeConfig } from '../config/storeConfig';
import { unlockScroll } from '../utils/scroll';
import './Splash.css';

// يد ماسكة حبل الستارة (SVG بسيط)
function Hand() {
  return (
    <svg className="intro__hand" viewBox="0 0 64 84" aria-hidden="true">
      <rect x="16" y="56" width="32" height="26" rx="5" fill="#f4f1ea" stroke="#cfc8b8" strokeWidth="2" />
      <rect x="14" y="20" width="36" height="42" rx="15" fill="#f1c69b" stroke="#c99568" strokeWidth="2" />
      <path d="M14 31h24M14 40h24M14 49h22" stroke="#c99568" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="47" cy="35" rx="6.5" ry="12" fill="#f1c69b" stroke="#c99568" strokeWidth="2" />
      <circle cx="32" cy="16" r="6" fill="#f6c453" stroke="#a8710a" strokeWidth="2" />
    </svg>
  );
}

export default function Splash({ onDone, onTrack }) {
  const [phase, setPhase] = useState('idle'); // idle ← opening | leaving
  const timers = useRef([]);
  const { autoOpenSeconds } = storeConfig.intro;

  const later = (fn, ms) => {
    timers.current.push(setTimeout(fn, ms));
  };

  // قفل تمرير الصفحة أثناء الستارة، وفكه صراحةً عند الإزالة
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    if (autoOpenSeconds > 0) later(open, autoOpenSeconds * 1000);
    return () => {
      timers.current.forEach(clearTimeout);
      unlockScroll();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const open = useCallback(() => setPhase((p) => (p === 'idle' ? 'opening' : p)), []);

  // لما يبدأ الفتح/الخروج نحدد وقت إزالة الشاشة بعد انتهاء الأنيميشن
  useEffect(() => {
    if (phase === 'opening') later(onDone, 2600);
    if (phase === 'leaving') later(onDone, 500);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const track = () => {
    if (phase !== 'idle') return;
    setPhase('leaving');
    onTrack();
  };

  return (
    <div className={`intro is-${phase}`} role="dialog" aria-label="مرحباً بك في حواوشي السعادة">
      <div className="intro__bg" />
      <div className="intro__panel intro__panel--l" />
      <div className="intro__panel intro__panel--r" />
      <div className="intro__valance" />

      {/* اللوجو على الستارة */}
      <div className="intro__logo">
        <Logo placement="intro" size={150} light />
      </div>

      {/* حبل الستارة + اليد (الضغط عليه بيفتح الستارة) */}
      <button type="button" className="intro__rope" onClick={open} aria-label="اسحب الحبل لفتح الستارة">
        <Hand />
      </button>

      <div className="intro__actions">
        <button type="button" className="intro__cta" onClick={open} autoFocus>
          اضغط هنا عشان تفتح الستارة وتشوف الأصناف
          {autoOpenSeconds > 0 && phase === 'idle' && <span className="intro__progress" style={{ animationDuration: `${autoOpenSeconds}s`, animationDelay: '0s' }} />}
        </button>
        <button type="button" className="intro__track" onClick={track}>
          <PackageSearch size={18} /> تتبع طلبك
        </button>
      </div>
    </div>
  );
}
