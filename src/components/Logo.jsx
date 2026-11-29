// ============================================================
// لوجو "حواوشي السعادة": رغيف حواوشي بيبتسم + بخار + اسم المطعم (SVG)
// size: حجم الأيقونة | showText: إظهار الاسم بجانبها
// لتغيير ألوان الرغيف عدّل قيم fill / stroke في الـ SVG.
// ============================================================
export function LogoMark({ size = 44, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} role="img" aria-label="لوجو حواوشي السعادة">
      {/* البخار */}
      <g fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round">
        <path d="M22 14c-3-3 3-5 0-9" className="animate-steam" />
        <path d="M32 13c-3-3 3-5 0-9" className="animate-steam" style={{ animationDelay: '.6s' }} />
        <path d="M42 14c-3-3 3-5 0-9" className="animate-steam" style={{ animationDelay: '1.2s' }} />
      </g>
      {/* جسم الرغيف */}
      <path d="M6 41C6 28 19 20 32 20s26 8 26 21c0 9-9 14-26 14S6 50 6 41Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
      {/* لمعة على القشرة */}
      <path d="M16 30c4-4 9-6 14-6" fill="none" stroke="#FEF3C7" strokeWidth="3" strokeLinecap="round" />
      {/* العينين */}
      <circle cx="24" cy="37" r="2.8" fill="#1C1917" />
      <circle cx="40" cy="37" r="2.8" fill="#1C1917" />
      {/* الابتسامة */}
      <path d="M22 45q10 9 20 0" fill="none" stroke="#1C1917" strokeWidth="3" strokeLinecap="round" />
      {/* الخدود */}
      <circle cx="16" cy="44" r="3" fill="#C81E1E" opacity=".35" />
      <circle cx="48" cy="44" r="3" fill="#C81E1E" opacity=".35" />
    </svg>
  );
}

export default function Logo({ size = 44, showText = true, light = false }) {
  return (
    <span className="inline-flex items-center gap-2">
      <LogoMark size={size} />
      {showText && (
        <span className={`text-xl font-black leading-none md:text-2xl ${light ? 'text-white' : 'text-brand'}`}>
          حواوشي <span className={light ? 'text-gold' : 'text-gold-dark'}>السعادة</span>
        </span>
      )}
    </span>
  );
}
