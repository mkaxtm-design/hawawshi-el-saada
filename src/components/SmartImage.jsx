// ============================================================
// <SmartImage /> - مكوّن الصور الذكي
// لو src فاضي أو الصورة مش موجودة => يعرض إطار توضيحي مكتوب فيه المطلوب والمقاس:
//   "[مكان صورة: وصف الصورة - المقاس]"
// الاستخدام:
//   <SmartImage src={IMAGES.hero.poster} label="صورة الحواوشي بالجبنة" size="1200x900" className="aspect-[4/3]" />
// className يحدد شكل/نسبة الإطار (مثل aspect-[4/3] أو h-48).
// ============================================================
import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { resolveAsset } from '../utils/helpers';

export default function SmartImage({ src, label, size, className = '', alt }) {
  const [failed, setFailed] = useState(false);
  const url = resolveAsset(src);

  // الصورة موجودة وشغالة
  if (url && !failed) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <img
          src={url}
          alt={alt || label}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  // الفراغ التوضيحي (Placeholder)
  return (
    <div
      className={`flex flex-col items-center justify-center gap-1 border-2 border-dashed border-gold/60 bg-gradient-to-br from-gold-light to-cream p-3 text-center ${className}`}
    >
      <ImageOff className="h-5 w-5 text-gold-dark/70" />
      <span className="text-xs font-bold leading-snug text-gold-dark md:text-sm">
        [مكان صورة: {label}
        {size ? ` - ${size}` : ''}]
      </span>
    </div>
  );
}
