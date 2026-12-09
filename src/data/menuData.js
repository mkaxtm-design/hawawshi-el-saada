// ============================================================
// بيانات المنيو (احتياطية/ابتدائية)
// الموقع يستخدم هذا الملف طالما جدول products في Supabase فاضي أو غير متصل.
// لتعديل سعر: غيّر قيمة price. لإضافة صنف: انسخ سطراً وغيّر الـ id (فريد وبالإنجليزي).
//
// حقول الصنف:
//   categoryId  => القسم (من قائمة categories بالأسفل)
//   description => المكونات (تظهر تحت اسم الصنف)
//   isNew       => true يظهر عليه شارة "جديد"
//   custom      => true يظهر له زر "ظبّط رغيفك" (إضافات وصوصات)
//   bestSeller  => يظهر في قسم الأكثر مبيعاً
//   tags        => شارات إضافية (مثل 'الأكثر طلباً 🔥')
// الصور: لو عايز تضيف صورة لصنف بعدين، ضعها في src/config/images.js (مش هنا).
// ============================================================

// ---------- الأقسام (بالترتيب المعروض) ----------
export const categories = [
  { id: 'hawawshi', name: 'حواوشي', icon: '🥖' },
  { id: 'sauce-hawawshi', name: 'حواوشي صوصات', icon: '🌶️' },
  { id: 'mix-loaf', name: 'مكس رغيفك', icon: '🔥' },
  { id: 'hawawshi-mix', name: 'حواوشي ميكس', icon: '🧀' },
  { id: 'rockets', name: 'صواريخ على الفحم وورقة', icon: '🚀' },
  { id: 'sides', name: 'الإضافات', icon: '🍟' },
  { id: 'dips', name: 'الصوصات والمقبلات', icon: '🥫' },
];

// ---------- المنتجات ----------
export const products = [
  // ===== 1) حواوشي (الأصناف الأساسية) =====
  { id: 'hw-sada', categoryId: 'hawawshi', name: 'سادة', price: 25, custom: true },
  { id: 'hw-makhsous', categoryId: 'hawawshi', name: 'مخصوص', price: 40, custom: true, bestSeller: true, tags: ['الأكثر طلباً 🔥'] },
  { id: 'hw-mozzarella', categoryId: 'hawawshi', name: 'موتزاريلا', price: 55, custom: true, bestSeller: true },
  { id: 'hw-cheddar', categoryId: 'hawawshi', name: 'شيدر', price: 55, custom: true },
  { id: 'hw-roomy', categoryId: 'hawawshi', name: 'رومي', price: 55, custom: true },
  { id: 'hw-veggies', categoryId: 'hawawshi', name: 'خضار', price: 55, custom: true },
  { id: 'hw-kiri', categoryId: 'hawawshi', name: 'كيري', price: 70, custom: true },
  { id: 'hw-sausage', categoryId: 'hawawshi', name: 'سجق', price: 70, custom: true },
  { id: 'hw-pastrami', categoryId: 'hawawshi', name: 'بسطرمة', price: 70, custom: true },
  { id: 'hw-hotdog', categoryId: 'hawawshi', name: 'هوت دوج', price: 70, custom: true },
  { id: 'hw-roastbeef', categoryId: 'hawawshi', name: 'روز بيف', price: 70, custom: true },
  { id: 'hw-salami', categoryId: 'hawawshi', name: 'سلامي', price: 70, custom: true },
  { id: 'hw-turkey', categoryId: 'hawawshi', name: 'تركي مدخن', price: 70, custom: true },
  { id: 'hw-halawani', categoryId: 'hawawshi', name: 'حلواني فراخ', price: 70, custom: true },
  { id: 'hw-chicken', categoryId: 'hawawshi', name: 'فراخ', price: 70, custom: true },

  // ===== 2) حواوشي صوصات =====
  { id: 'hs-bbq', categoryId: 'sauce-hawawshi', name: 'حواوشي باربكيو', price: 50, custom: true },
  { id: 'hs-ranch', categoryId: 'sauce-hawawshi', name: 'حواوشي رانش', price: 50, custom: true },
  { id: 'hs-bigtasty', categoryId: 'sauce-hawawshi', name: 'حواوشي بيج تيستي', price: 50, custom: true },
  { id: 'hs-hot', categoryId: 'sauce-hawawshi', name: 'حواوشي هوت صوص', price: 50, custom: true, tags: ['حار 🌶️'] },

  // ===== 3) مكس رغيفك =====
  { id: 'mx-cheese', categoryId: 'mix-loaf', name: 'مكس جبن', price: 70, custom: true, bestSeller: true, description: 'لحم + موتزاريلا + شيدر + رومي + خضار' },
  { id: 'mx-extra', categoryId: 'mix-loaf', name: 'اكسترا', price: 90, custom: true, isNew: true, description: 'لحمة + تركي مدخن + حلواني فراخ + موتزاريلا + شيدر' },
  { id: 'mx-rica', categoryId: 'mix-loaf', name: 'ريكا', price: 90, custom: true, isNew: true, description: 'لحمة + هوت دوج + سلامي + روز بيف + خضار + موتزاريلا' },
  { id: 'mx-saada', categoryId: 'mix-loaf', name: 'السعادة', price: 100, custom: true, bestSeller: true, tags: ['صنف مميز ⭐'], description: 'لحمة + سجق + بسطرمة + روز بيف + خضار + موتزاريلا + شيدر' },
  { id: 'mx-mazganji', categoryId: 'mix-loaf', name: 'المزجانجي', price: 110, custom: true, description: 'لحمة + سجق + تركي + روز بيف + سلامي + موتزاريلا + خضار' },
  { id: 'mx-silvester', categoryId: 'mix-loaf', name: 'سلفستر', price: 110, custom: true, isNew: true, description: 'لحمة + سجق + هوت دوج + بسطرمة + تركي + سلامي + موتزاريلا + شيدر' },
  { id: 'mx-season', categoryId: 'mix-loaf', name: 'سيزون', price: 120, custom: true, isNew: true, description: 'فراخ + بسطرمة + تركي + خضار + موتزاريلا + شيدر' },
  { id: 'mx-nesr', categoryId: 'mix-loaf', name: 'نسر الأهلي', price: 120, custom: true, isNew: true, description: 'فراخ + تركي + حلواني فراخ + موتزاريلا + شيدر' },
  { id: 'mx-qorma', categoryId: 'mix-loaf', name: 'قورمة لحمة', price: 135, custom: true, description: 'لحم متبلة + قطع لحم + خضار + موتزاريلا' },
  { id: 'mx-entrecote', categoryId: 'mix-loaf', name: 'ميكس أنتركوت', price: 140, custom: true, description: 'شرائح لحم + أنتركوت + شيدر + خضار' },
  { id: 'mx-nakhnookh', categoryId: 'mix-loaf', name: 'نخنوخ', price: 150, custom: true, isNew: true, description: 'لحمة + تركي مدخن + أنتركوت + خضار + شيدر' },

  // ===== 4) حواوشي ميكس =====
  { id: 'hm-pastrami-kiri', categoryId: 'hawawshi-mix', name: 'بسطرمة كيري', price: 90, custom: true, isNew: true, description: 'بسطرمة + كيري + خضار' },
  { id: 'hm-sausage-kiri', categoryId: 'hawawshi-mix', name: 'سجق كيري', price: 90, custom: true, isNew: true, description: 'سجق + كيري + خضار' },
  { id: 'hm-basit', categoryId: 'hawawshi-mix', name: 'بسيط', price: 120, custom: true, isNew: true, description: 'تركي + بسطرمة + خضار + شرائح شيدر' },

  // ===== 5) صواريخ على الفحم وورقة =====
  { id: 'rk-hawawshi', categoryId: 'rockets', name: 'حواوشي على الفحم', price: 60 },
  { id: 'rk-kofta', categoryId: 'rockets', name: 'صاروخ كفتة على الفحم', price: 65 },
  { id: 'rk-hotdog', categoryId: 'rockets', name: 'صاروخ هوت دوج على الفحم', price: 50 },
  { id: 'rk-chicken', categoryId: 'rockets', name: 'صاروخ فراخ على الفحم', price: 60 },
  { id: 'rk-paper-meat', categoryId: 'rockets', name: 'ورقة لحمة', price: 220 },
  { id: 'rk-paper-sausage', categoryId: 'rockets', name: 'ورقة سجق', price: 170 },

  // ===== 6) الإضافات (أطباق جانبية وإضافات داخل الرغيف) =====
  { id: 'sd-fries', categoryId: 'sides', name: 'بطاطس', price: 20 },
  { id: 'sd-fries-cheddar', categoryId: 'sides', name: 'بطاطس شيدر', price: 30 },
  { id: 'sd-fries-hot', categoryId: 'sides', name: 'بطاطس هوت صوص', price: 30 },
  { id: 'sd-mozzarella', categoryId: 'sides', name: 'إضافة موتزاريلا', price: 20 },
  { id: 'sd-cheddar', categoryId: 'sides', name: 'إضافة شيدر', price: 20 },
  { id: 'sd-roomy', categoryId: 'sides', name: 'إضافة رومي', price: 20 },
  { id: 'sd-kiri', categoryId: 'sides', name: 'إضافة كيري', price: 20 },
  { id: 'sd-veggies', categoryId: 'sides', name: 'إضافة خضار', price: 20 },
  { id: 'sd-meat', categoryId: 'sides', name: 'إضافة لحوم', price: 30 },

  // ===== 7) الصوصات والمقبلات =====
  { id: 'dp-bbq', categoryId: 'dips', name: 'باربكيو', price: 10 },
  { id: 'dp-bigtasty', categoryId: 'dips', name: 'بيج تيستي', price: 10 },
  { id: 'dp-tahini', categoryId: 'dips', name: 'طحينة', price: 10 },
  { id: 'dp-hot', categoryId: 'dips', name: 'هوت صوص', price: 10 },
  { id: 'dp-ranch', categoryId: 'dips', name: 'رانش', price: 10 },
  { id: 'dp-pickles', categoryId: 'dips', name: 'مخلل', price: 10 },
  { id: 'dp-pickled-tomato', categoryId: 'dips', name: 'طماطم مخللة', price: 10 },
];

// ---------- خيارات "ظبّط رغيفك" (للأصناف اللي فيها custom: true) ----------
// type: 'multi' = اختيار متعدد | price = الزيادة على السعر (ج.م)
// أسعار الإضافات مطابقة لقسم "الإضافات" في المنيو
export const customizationGroups = [
  {
    id: 'extras', label: 'إضافات داخل الرغيف (بسعر إضافي)', short: 'إضافات', type: 'multi', defaultId: null,
    options: [
      { id: 'mozzarella', label: 'موتزاريلا', price: 20 },
      { id: 'cheddar', label: 'شيدر', price: 20 },
      { id: 'roomy', label: 'رومي', price: 20 },
      { id: 'kiri', label: 'كيري', price: 20 },
      { id: 'veggies', label: 'خضار', price: 20 },
      { id: 'meat', label: 'لحوم', price: 30 },
    ],
  },
  {
    id: 'sauces', label: 'صوصات', short: 'صوصات', type: 'multi', defaultId: null,
    options: [
      { id: 'bbq', label: 'باربكيو', price: 10 },
      { id: 'bigtasty', label: 'بيج تيستي', price: 10 },
      { id: 'tahini', label: 'طحينة', price: 10 },
      { id: 'hot', label: 'هوت صوص', price: 10 },
      { id: 'ranch', label: 'رانش', price: 10 },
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
