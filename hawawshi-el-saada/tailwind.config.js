// ============================================================
// إعدادات Tailwind - الألوان والخط والأنيميشن
// لتغيير ألوان الموقع كله عدّل القيم هنا فقط.
// ============================================================
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // الأحمر الحار / الطماطم (اللون الأساسي)
        brand: { DEFAULT: '#C81E1E', dark: '#9B1313', light: '#FDECEC' },
        // الذهبي / الجبنة السايحة (لون التمييز)
        gold: { DEFAULT: '#F59E0B', dark: '#B45309', light: '#FEF3C7' },
        // الكريمي الدافئ (خلفية الموقع)
        cream: '#FFFBEB',
        // الفحمي المشوي (النصوص والعناصر الداكنة)
        charcoal: '#1C1917',
      },
      fontFamily: {
        // خط Cairo يتم تحميله من Google Fonts في index.html
        sans: ['Cairo', 'Tajawal', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        fadeUp: { '0%': { opacity: 0, transform: 'translateY(14px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        pop: { '0%': { transform: 'scale(1)' }, '50%': { transform: 'scale(1.5)' }, '100%': { transform: 'scale(1)' } },
        slideUp: { '0%': { transform: 'translateY(100%)' }, '100%': { transform: 'translateY(0)' } },
        slideSide: { '0%': { transform: 'translateX(-100%)' }, '100%': { transform: 'translateX(0)' } },
        fadeIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        steam: { '0%': { opacity: 0, transform: 'translateY(6px)' }, '50%': { opacity: 0.9 }, '100%': { opacity: 0, transform: 'translateY(-10px)' } },
      },
      animation: {
        'fade-up': 'fadeUp .5s ease-out both',
        pop: 'pop .35s ease-out',
        'slide-up': 'slideUp .3s ease-out',
        'slide-side': 'slideSide .3s ease-out',
        'fade-in': 'fadeIn .25s ease-out',
        steam: 'steam 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
