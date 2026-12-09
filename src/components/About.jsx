// ============================================================
// قسم "قصتنا والفرع والتواصل"
// القصة: عدّل النص بحرية. الخريطة: من storeConfig.branch.mapsEmbedQuery
// ============================================================
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ColorLogo } from './Logo';
import { storeConfig } from '../config/storeConfig';
import { formatTimeAr, whatsappUrl } from '../utils/helpers';

export default function About() {
  const { branch, contact, hours } = storeConfig;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(branch.mapsEmbedQuery)}&output=embed`;

  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-12">
      {/* ----- قصتنا ----- */}
      <div className="grid items-center gap-8 md:grid-cols-2">
        {/* اللوجو الملون (logo-hero.png) */}
        <div className="flex justify-center">
          <ColorLogo className="h-56 md:h-72" />
        </div>
        <div>
          <h2 className="section-title mb-3">قصة حواوشي السعادة 🥖</h2>
          {/* عدّل نص القصة هنا */}
          <p className="leading-loose text-stone-700">
            بدأنا بفكرة بسيطة: رغيف حواوشي يفرّح اللي ياكله. بنختار لحمة بلدي طازجة كل يوم، ونتبّلها على أصولها بالبصل والفلفل
            والتوابل، ونحشيها في عيش بيتخبز قدامك، ونطلّعها من الفرن مقرمشة وسخنة وجبنتها سايحة.
          </p>
          <p className="mt-3 leading-loose text-stone-700">
            في فرعنا في ألف مسكن هتلاقي الطعم اللي بيفكّرك بحواوشي زمان، بس بخدمة سريعة وتوصيل لحد باب البيت.
          </p>
        </div>
      </div>

      {/* ----- الفرع والتواصل ----- */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="card space-y-4 p-6">
          <h3 className="text-xl font-black">فرع {branch.area}</h3>
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <div>
              {branch.address}
              <a
                href={branch.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex w-fit items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-sm font-bold text-white transition hover:bg-brand-dark active:scale-95"
              >
                <MapPin className="h-4 w-4" /> اضغط لفتح اللوكيشن
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <div>
              كل يوم من {formatTimeAr(hours.open)} حتى {formatTimeAr(hours.close)}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="h-5 w-5 shrink-0 text-brand" />
            <a href={`tel:${contact.whatsappDisplay}`} className="font-bold" dir="ltr">
              {contact.whatsappDisplay}
            </a>
          </div>
          {contact.hotline && (
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 shrink-0 text-brand" />
              <a href={`tel:${contact.hotline}`} className="font-bold" dir="ltr">
                {contact.hotline} (الخط الساخن)
              </a>
            </div>
          )}
          <a href={whatsappUrl('أهلاً، عندي استفسار')} target="_blank" rel="noreferrer" className="btn-primary !bg-green-600 hover:!bg-green-700">
            <MessageCircle className="h-5 w-5" />
            كلمنا على واتساب
          </a>
        </div>

        {/* خريطة Google Maps المدمجة */}
        <iframe
          title="خريطة فرع ألف مسكن"
          src={mapSrc}
          className="h-72 w-full rounded-2xl border-0 shadow-sm md:h-full md:min-h-72"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
