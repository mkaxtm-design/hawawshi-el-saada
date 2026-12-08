// ============================================================
// الفوتر: المواعيد، العنوان، طرق الدفع المتاحة (بدون فيزا)، السوشيال ميديا
// ============================================================
import { Facebook, Instagram } from 'lucide-react';
import Logo from './Logo';
import { PAYMENT_METHODS, storeConfig } from '../config/storeConfig';
import { formatTimeAr } from '../utils/helpers';

export default function Footer() {
  const { branch, contact, hours, social } = storeConfig;
  return (
    <footer className="bg-charcoal pb-24 pt-10 text-stone-300 md:pb-10">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-3 text-sm">{storeConfig.tagline}</p>
          <div className="mt-4 flex gap-3">
            {social.facebook && (
              <a href={social.facebook} target="_blank" rel="noreferrer" aria-label="فيسبوك" className="rounded-full bg-white/10 p-2 transition hover:bg-brand">
                <Facebook className="h-5 w-5" />
              </a>
            )}
            {social.instagram && (
              <a href={social.instagram} target="_blank" rel="noreferrer" aria-label="إنستجرام" className="rounded-full bg-white/10 p-2 transition hover:bg-brand">
                <Instagram className="h-5 w-5" />
              </a>
            )}
          </div>
        </div>

        <div className="space-y-1 text-sm">
          <h4 className="mb-2 font-black text-white">مواعيد وعنوان</h4>
          <p>
            كل يوم: {formatTimeAr(hours.open)} - {formatTimeAr(hours.close)}
          </p>
          <p>{branch.area}</p>
          <p>{branch.address}</p>
          <p dir="ltr" className="text-start">
            {contact.whatsappDisplay}
          </p>
        </div>

        <div className="text-sm">
          <h4 className="mb-2 font-black text-white">طرق الدفع (عند الاستلام)</h4>
          <ul className="space-y-1">
            {PAYMENT_METHODS.map((m) => (
              <li key={m.id}>
                {m.icon} {m.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-8 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} {storeConfig.name} - جميع الحقوق محفوظة
      </p>
    </footer>
  );
}
