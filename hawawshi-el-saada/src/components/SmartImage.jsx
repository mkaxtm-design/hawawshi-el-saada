// ============================================================
// <SmartImage /> - مكوّن الصور الذكي
//  * لو src موجود وشغال => يعرض الصورة.
//  * لو src فاضي أو الصورة مش موجودة => ما بيعرضش حاجة (null)، فمفيش إطارات فاضية في الموقع.
//  * لو عايز إطار توضيحي أثناء التطوير مرر  showPlaceholder  مع label و size:
//      <SmartImage src="" label="صورة كذا" size="800x600" showPlaceholder />
// ============================================================
import { useState } from 'react';
import { resolveAsset } from '../utils/helpers';

export default function SmartImage({ src, label, size, className = '', alt, showPlaceholder = false }) {
  const [failed, setFailed] = useState(false);
  const url = resolveAsset(src);

  if (url && !failed) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <img src={url} alt={alt || label || ''} loading="lazy" onError={() => setFailed(true)} className="h-full w-full object-cover" />
      </div>
    );
  }

  if (!showPlaceholder) return null;
  return (
    <div className={`flex items-center justify-center border-2 border-dashed border-gold/60 bg-gold-light p-3 text-center text-xs font-bold text-gold-dark ${className}`}>
      [مكان صورة: {label}
      {size ? ` - ${size}` : ''}]
    </div>
  );
}
