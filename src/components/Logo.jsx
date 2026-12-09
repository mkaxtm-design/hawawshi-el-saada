// ============================================================
// اللوجو
//  - Logo      : placement = 'header' | 'footer' | 'intro'
//                header : logo-mono.png
//                footer : logo-footer.png  (لو مش موجود => logo-mono.png بالأبيض)
//                intro  : logo-intro.png   (لو مش موجود => logo-mono.png بالأبيض)
//  - ColorLogo : اللوجو الملون logo-hero.png (الـ Hero وقسم قصتنا)
//  - LogoMark  : الرغيف المبتسم (SVG) - بيظهر تلقائياً بدل الصورة لو ملفات اللوجو لسه مش موجودة
// المسارات من src/config/images.js
// ============================================================
import { useState } from 'react';
import { IMAGES } from '../config/images';
import { resolveAsset } from '../utils/helpers';

// الرغيف المبتسم (احتياطي)
export function LogoMark({ size = 44, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} role="img" aria-label="لوجو حواوشي السعادة">
      <g fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round">
        <path d="M22 14c-3-3 3-5 0-9" className="animate-steam" />
        <path d="M32 13c-3-3 3-5 0-9" className="animate-steam" style={{ animationDelay: '.6s' }} />
        <path d="M42 14c-3-3 3-5 0-9" className="animate-steam" style={{ animationDelay: '1.2s' }} />
      </g>
      <path d="M6 41C6 28 19 20 32 20s26 8 26 21c0 9-9 14-26 14S6 50 6 41Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
      <path d="M16 30c4-4 9-6 14-6" fill="none" stroke="#FEF3C7" strokeWidth="3" strokeLinecap="round" />
      <circle cx="24" cy="37" r="2.8" fill="#1C1917" />
      <circle cx="40" cy="37" r="2.8" fill="#1C1917" />
      <path d="M22 45q10 9 20 0" fill="none" stroke="#1C1917" strokeWidth="3" strokeLinecap="round" />
      <circle cx="16" cy="44" r="3" fill="#C81E1E" opacity=".35" />
      <circle cx="48" cy="44" r="3" fill="#C81E1E" opacity=".35" />
    </svg>
  );
}

// سلسلة الملفات لكل مكان: بنجرب الأول، ولو مش موجود ننتقل للي بعده
// invert: true => نحوّل اللوجو لأبيض نقي (للخلفيات الداكنة) لأنه logo-mono العام
const CHAINS = {
  header: [{ key: 'mono', invert: false }],
  footer: [{ key: 'footer', invert: false }, { key: 'mono', invert: true }],
  intro: [{ key: 'intro', invert: false }, { key: 'mono', invert: true }],
};

// اللوجو بالاسم الاحتياطي (SVG + اسم المطعم)
function FallbackLogo({ size, light }) {
  return (
    <span className="inline-flex items-center gap-2">
      <LogoMark size={size} />
      <span className={`text-xl font-black leading-none md:text-2xl ${light ? 'text-white' : 'text-brand'}`}>
        حواوشي <span className={light ? 'text-gold' : 'text-gold-dark'}>السعادة</span>
      </span>
    </span>
  );
}

// size = ارتفاع الصورة بالبكسل | light = الخلفية داكنة (للنسخة الاحتياطية فقط)
export default function Logo({ size = 44, light = false, placement = 'header', className = '' }) {
  // نستبعد المسارات الفاضية في images.js
  const chain = (CHAINS[placement] || CHAINS.header).filter((c) => IMAGES.logos[c.key]);
  const [idx, setIdx] = useState(0);
  const item = chain[idx];
  if (!item) return <FallbackLogo size={size} light={light} />; // كل الملفات مش موجودة
  const src = resolveAsset(IMAGES.logos[item.key]);
  return (
    <img
      src={src}
      alt="حواوشي السعادة"
      onError={() => setIdx((i) => i + 1)}
      style={{ height: size }}
      className={`w-auto object-contain ${item.invert ? 'brightness-0 invert' : ''} ${className}`}
    />
  );
}

// اللوجو الملون الكبير: className للتحكم في الحجم (مثل h-56)
export function ColorLogo({ className = 'h-56' }) {
  const [failed, setFailed] = useState(false);
  const src = resolveAsset(IMAGES.logos.hero);
  if (!src || failed) {
    return (
      <div className={`flex flex-col items-center justify-center gap-2 ${className}`}>
        <LogoMark size={140} />
        <span className="text-3xl font-black text-brand">حواوشي السعادة</span>
      </div>
    );
  }
  return <img src={src} alt="حواوشي السعادة" onError={() => setFailed(true)} className={`w-auto object-contain ${className}`} />;
}
