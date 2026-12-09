// ============================================================
// الفوتر: المواعيد، العنوان، طرق الدفع المتاحة (بدون فيزا)، السوشيال ميديا
// ============================================================
import { MapPin } from 'lucide-react';
import Logo from './Logo';
import SocialIcons from './SocialIcons';
import { PAYMENT_METHODS, storeConfig } from '../config/storeConfig';
import { formatTimeAr } from '../utils/helpers';

export default function Footer() {
  const { branch, contact, hours } = storeConfig;
  return (
    <footer className="bg-charcoal pb-24 pt-10 text-stone-300 md:pb-10">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-3">
        <div>
          <Logo light placement="footer" />
          <p className="mt-3 text-sm">{storeConfig.tagline}</p>
        </div>

        <div className="space-y-1 text-sm">
          <h4 className="mb-2 font-black text-white">مواعيد وعنوان</h4>
          <p>
            كل يوم: {formatTimeAr(hours.open)} - {formatTimeAr(hours.close)}
          </p>
          <p>{branch.area}</p>
          <p>{branch.address}</p>
          <a
            href={branch.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 font-bold text-gold transition hover:bg-brand hover:text-white"
          >
            <MapPin className="h-4 w-4" /> اضغط لفتح اللوكيشن
          </a>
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
      <SocialIcons className="mt-8" />
      <p className="mt-4 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} {storeConfig.name} - جميع الحقوق محفوظة
      </p>
    </footer>
  );
}
