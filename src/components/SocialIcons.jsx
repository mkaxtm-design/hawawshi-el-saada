// ============================================================
// أيقونات السوشيال ميديا (SVG داخلي) - فيسبوك / إنستجرام / تيك توك
// الروابط من storeConfig.social (أي رابط فاضي بيتخفى)
// ============================================================
import { storeConfig } from '../config/storeConfig';

const ICONS = {
  facebook: {
    label: 'فيسبوك',
    d: 'M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z',
  },
  instagram: {
    label: 'إنستجرام',
    d: 'M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.2-3.4a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z',
  },
  tiktok: {
    label: 'تيك توك',
    d: 'M16.6 2h-3.2v13.3a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .8.1V9.2a6.1 6.1 0 1 0 5.3 6.1V8.6a7.3 7.3 0 0 0 4.3 1.4V6.8a4.3 4.3 0 0 1-4.3-4.8z',
  },
};

export default function SocialIcons({ className = '' }) {
  const { social } = storeConfig;
  const items = Object.keys(ICONS).filter((k) => social[k]);
  if (!items.length) return null;
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      {items.map((k) => (
        <a
          key={k}
          href={social[k]}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ICONS[k].label}
          title={ICONS[k].label}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition duration-200 hover:-translate-y-0.5 hover:bg-brand active:scale-95"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
            <path d={ICONS[k].d} />
          </svg>
        </a>
      ))}
    </div>
  );
}
