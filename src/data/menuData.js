// ============================================================
// بيانات المنيو (احتياطية/ابتدائية)
// الموقع يستخدم هذا الملف طالما جدول products في Supabase فاضي أو غير متصل.
// لتعديل سعر: غيّر قيمة price. لإضافة صنف: انسخ سطراً وغيّر الـ id (فريد وبالإنجليزي).
// ============================================================

// ---------- الأقسام (بالترتيب المعروض) ----------
export const categories = [
  { id: 'offers', name: 'عروض وبوكسات اللمة 🔥', icon: '🔥' },
  { id: 'hawawshi', name: 'حواوشي لحمة بلدي', icon: '🥖' },
  { id: 'sausage', name: 'سجق ومكسات', icon: '🌭' },
  { id: 'chicken', name: 'فراخ', icon: '🍗' },
  { id: 'sides', name: 'إضافات ومقبلات', icon: '🍟' },
  { id: 'drinks', name: 'مشروبات وحلو', icon: '🥤' },
];

// ---------- المنتجات ----------
// custom: true   => يظهر له زر "ظبّط رغيفك" (نافذة التخصيص)
// bestSeller     => يظهر في قسم الأكثر مبيعاً
// tags           => الشارات فوق الكارت
// price          => السعر بالجنيه (للحجم "سنجل" في الأصناف القابلة للتخصيص)
// صورة كل منتج تُحدد في src/config/images.js بنفس الـ id
export const products = [
  // ===== عروض وبوكسات اللمة =====
  { id: 'box-lamma', categoryId: 'offers', name: 'بوكس اللمة', description: '4 حواوشي لحمة بلدي + بطاطس كبيرة + طحينة + 4 مشروبات', price: 399, tags: ['الأكثر طلباً 🔥'], bestSeller: true },
  { id: 'box-duo', categoryId: 'offers', name: 'بوكس الاتنين', description: '2 حواوشي دبل + بطاطس + 2 بيبسي', price: 229, tags: ['عرض'] },
  { id: 'box-family', categoryId: 'offers', name: 'بوكس العيلة', description: '6 حواوشي + 2 بطاطس + طحينة + مخلل بلدي + 6 مشروبات', price: 579, tags: ['للعيلة'] },
  { id: 'box-sausage-mix', categoryId: 'offers', name: 'عرض السجق المكس', description: '2 ساندوتش سجق + حواوشي + بطاطس', price: 199, tags: ['عرض'] },

  // ===== حواوشي لحمة بلدي (قابل للتخصيص) =====
  { id: 'hw-classic', categoryId: 'hawawshi', name: 'حواوشي لحمة بلدي', description: 'لحمة بلدي مفرومة بالبصل والفلفل والتوابل، في عيش مقرمش', price: 85, tags: ['الأكثر طلباً 🔥'], bestSeller: true, custom: true },
  { id: 'hw-cheese', categoryId: 'hawawshi', name: 'حواوشي بالجبنة السايحة', description: 'لحمة بلدي مع موتزاريلا سايحة تتمطّ', price: 110, tags: ['اختيار الشيف'], bestSeller: true, custom: true },
  { id: 'hw-pastrami', categoryId: 'hawawshi', name: 'حواوشي بسطرمة وجبنة', description: 'لحمة بلدي + بسطرمة + مكس جبن', price: 125, tags: [], custom: true },
  { id: 'hw-fire', categoryId: 'hawawshi', name: 'حواوشي النار', description: 'لحمة بلدي بالهلابينو والشطة الحارة', price: 100, tags: ['حار 🌶️'], bestSeller: true, custom: true },
  { id: 'hw-special', categoryId: 'hawawshi', name: 'حواوشي السعادة سبيشال', description: 'لحمة بلدي + لية ضاني + مكس جبن + هلابينو', price: 145, tags: ['اختيار الشيف', 'حار 🌶️'], bestSeller: true, custom: true },

  // ===== سجق ومكسات =====
  { id: 'sg-classic', categoryId: 'sausage', name: 'ساندوتش سجق بلدي', description: 'سجق بلدي متبّل على أصوله، بالفلفل والطماطم', price: 75, tags: [], custom: true },
  { id: 'sg-cheese', categoryId: 'sausage', name: 'سجق بالجبنة', description: 'سجق بلدي مع جبنة موتزاريلا سايحة', price: 90, tags: [], custom: true },
  { id: 'sg-mix', categoryId: 'sausage', name: 'مكس سجق وحواوشي', description: 'نص سجق ونص حواوشي في رغيف واحد', price: 105, tags: ['اختيار الشيف'], bestSeller: true, custom: true },
  { id: 'sg-plate', categoryId: 'sausage', name: 'طبق سجق مشوي', description: 'سجق مشوي مع بطاطس وسلطة وطحينة', price: 110, tags: [] },

  // ===== فراخ =====
  { id: 'ch-grill', categoryId: 'chicken', name: 'ساندوتش فراخ مشوية', description: 'صدور فراخ مشوية مع ثوم وخس وبطاطس', price: 80, tags: [] },
  { id: 'ch-crispy', categoryId: 'chicken', name: 'كرسبي فراخ', description: 'فراخ مقرمشة بالصوص الخاص', price: 85, tags: ['حار 🌶️'] },
  { id: 'ch-strips', categoryId: 'chicken', name: 'استربس فراخ (6 قطع)', description: 'قطع استربس ذهبية مع صوص ثوم', price: 95, tags: [] },
  { id: 'ch-half', categoryId: 'chicken', name: 'نص فراخ مشوية', description: 'نص فرخة مشوية مع أرز وسلطة', price: 150, tags: [] },

  // ===== إضافات ومقبلات =====
  { id: 'side-fries', categoryId: 'sides', name: 'بطاطس محمرة', description: 'بطاطس مقرمشة طازجة', price: 35, tags: [] },
  { id: 'side-tahini', categoryId: 'sides', name: 'طحينة', description: 'طحينة بالليمون', price: 10, tags: [] },
  { id: 'side-pickles', categoryId: 'sides', name: 'مخلل بلدي', description: 'مخلل بلدي مشكل', price: 10, tags: [] },
  { id: 'side-salad', categoryId: 'sides', name: 'سلطة خضراء', description: 'خيار وطماطم وجرجير', price: 20, tags: [] },
  { id: 'side-tahini-salad', categoryId: 'sides', name: 'طحينة وسلطة', description: 'طبق طحينة مع سلطة بلدي', price: 25, tags: [] },
  { id: 'side-cheese-sauce', categoryId: 'sides', name: 'صوص جبنة', description: 'صوص جبنة شيدر ساخن', price: 15, tags: [] },

  // ===== مشروبات وحلو =====
  { id: 'dr-pepsi', categoryId: 'drinks', name: 'بيبسي', description: 'علبة بيبسي مثلجة', price: 20, tags: [] },
  { id: 'dr-mirinda', categoryId: 'drinks', name: 'ميرندا', description: 'علبة ميرندا مثلجة', price: 20, tags: [] },
  { id: 'dr-water', categoryId: 'drinks', name: 'مياه معدنية', description: 'زجاجة مياه', price: 8, tags: [] },
  { id: 'dr-mango', categoryId: 'drinks', name: 'عصير مانجو', description: 'عصير مانجو طازج', price: 30, tags: [] },
  { id: 'ds-umali', categoryId: 'drinks', name: 'أم علي', description: 'أم علي سخنة بالمكسرات', price: 45, tags: [] },
  { id: 'ds-basbousa', categoryId: 'drinks', name: 'بسبوسة بالقشطة', description: 'قطعة بسبوسة بالقشطة', price: 35, tags: [] },
];

// ---------- خيارات "ظبّط رغيفك" ----------
// type: 'single' = اختيار واحد | 'multi' = اختيار متعدد
// price = الزيادة على السعر الأساسي (ج.م) | defaultId = الاختيار الافتراضي
export const customizationGroups = [
  {
    id: 'bread', label: 'نوع العيش', short: 'عيش', type: 'single', defaultId: 'baladi',
    options: [
      { id: 'baladi', label: 'بلدي', price: 0 },
      { id: 'iskandarani', label: 'إسكندراني', price: 5 },
      { id: 'shami', label: 'شامي', price: 5 },
    ],
  },
  {
    id: 'size', label: 'الحجم', short: 'الحجم', type: 'single', defaultId: 'single',
    options: [
      { id: 'single', label: 'سنجل', price: 0 },
      { id: 'double', label: 'دبل', price: 60 }, // زيادة سعر الدبل
    ],
  },
  {
    id: 'doneness', label: 'التسوية', short: 'تسوية', type: 'single', defaultId: 'medium',
    options: [
      { id: 'crispy', label: 'مقرمش', price: 0 },
      { id: 'medium', label: 'وسط', price: 0 },
      { id: 'soft', label: 'طري', price: 0 },
    ],
  },
  {
    id: 'spice', label: 'مستوى الشطة', short: 'شطة', type: 'single', defaultId: 'mild',
    options: [
      { id: 'mild', label: 'بارد', price: 0 },
      { id: 'spicy', label: 'سبايسي', price: 0 },
      { id: 'fire', label: 'نار 🌶️', price: 0 },
    ],
  },
  {
    id: 'extras', label: 'إضافات (بسعر إضافي)', short: 'إضافات', type: 'multi', defaultId: null,
    options: [
      { id: 'mozzarella', label: 'جبن موتزاريلا', price: 20 },
      { id: 'mixcheese', label: 'مكس جبن', price: 15 },
      { id: 'pastrami', label: 'بسطرمة', price: 25 },
      { id: 'jalapeno', label: 'هلابينو', price: 8 },
      { id: 'lamb_fat', label: 'لية ضاني', price: 20 },
    ],
  },
];

// عناوين المجموعات (تُستخدم عند قراءة الخيارات من Supabase)
export const GROUP_META = Object.fromEntries(
  customizationGroups.map((g) => [g.id, { label: g.label, short: g.short, type: g.type }])
);

// ---------- تقييمات تجريبية (تظهر فقط لو storeConfig.showSampleReviews = true) ----------
export const sampleReviews = [
  { id: 's1', customer_name: 'عميل تجريبي', rating: 5, comment: 'نص تجريبي لمعاينة شكل التقييمات فقط.' },
  { id: 's2', customer_name: 'عميلة تجريبية', rating: 5, comment: 'نص تجريبي لمعاينة شكل التقييمات فقط.' },
  { id: 's3', customer_name: 'عميل تجريبي', rating: 4, comment: 'نص تجريبي لمعاينة شكل التقييمات فقط.' },
];
