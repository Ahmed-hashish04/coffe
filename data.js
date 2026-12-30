/*
  ============================================
  data.js — الأصناف الـ 70
  ============================================
  مقسمين على 7 أقسام:
  - قهوة ساخنة (10)
  - قهوة باردة (10)
  - شاي (10)
  - ماتشا (10)
  - مشروبات مصرية (10)
  - حلويات (10)
  - شيشة (10)
*/

const PRODUCTS = [

  /* ===== 1) قهوة ساخنة (10) ===== */
  { id: 'h01', name: 'إسبريسو', desc: 'شوت إسبريسو مركّز', price: 35, category: 'hot-coffee', img: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400', featured: true },
  // إسبريسو — مميز (يظهر في "الأكثر طلباً")

  { id: 'h02', name: 'أمريكانو', desc: 'إسبريسو + ماء ساخن', price: 40, category: 'hot-coffee', img: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?w=400' },

  { id: 'h03', name: 'كابوتشينو', desc: 'إسبريسو + حليب مبخر + رغوة', price: 50, category: 'hot-coffee', img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400', featured: true },
  // كابوتشينو — مميز

  { id: 'h04', name: 'لاتيه', desc: 'إسبريسو + حليب مبخر', price: 55, category: 'hot-coffee', img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400', featured: true },
  // لاتيه — مميز

  { id: 'h05', name: 'موكا', desc: 'إسبريسو + شوكولاتة + حليب', price: 60, category: 'hot-coffee', img: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400' },
  { id: 'h06', name: 'فلات وايت', desc: 'إسبريسو مزدوج + حليب مخملي', price: 55, category: 'hot-coffee', img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400' },
  { id: 'h07', name: 'ماكياتو', desc: 'إسبريسو + نقطة رغوة', price: 40, category: 'hot-coffee', img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400' },
  { id: 'h08', name: 'كورتادو', desc: 'إسبريسو + حليب مخفوق قليل', price: 45, category: 'hot-coffee', img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400' },
  { id: 'h09', name: 'سبانيش لاتيه', desc: 'إسبريسو + حليب مكثف', price: 65, category: 'hot-coffee', img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400' },
  { id: 'h10', name: 'شوكولاتة ساخنة', desc: 'شوكولاتة بالحليب الساخن', price: 50, category: 'hot-coffee', img: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400' },

  /* ===== 2) قهوة باردة (10) ===== */
  { id: 'c01', name: 'آيس لاتيه', desc: 'إسبريسو + حليب بارد + ثلج', price: 55, category: 'cold-coffee', img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400', featured: true },
  // آيس لاتيه — مميز

  { id: 'c02', name: 'آيس أمريكانو', desc: 'إسبريسو + ماء بارد + ثلج', price: 45, category: 'cold-coffee', img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400' },
  { id: 'c03', name: 'كولد برو', desc: 'قهوة منقوعة 12 ساعة', price: 65, category: 'cold-coffee', img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400' },
  { id: 'c04', name: 'آيس موكا', desc: 'إسبريسو + شوكولاتة + حليب', price: 65, category: 'cold-coffee', img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400' },
  { id: 'c05', name: 'فرابيه', desc: 'قهوة مخفوقة مع ثلج', price: 70, category: 'cold-coffee', img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400' },
  { id: 'c06', name: 'آيس سبانيش لاتيه', desc: 'إسبريسو + حليب مكثف + ثلج', price: 70, category: 'cold-coffee', img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400' },
  { id: 'c07', name: 'آيس كراميل ماكياتو', desc: 'إسبريسو + كراميل + حليب', price: 75, category: 'cold-coffee', img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400' },
  { id: 'c08', name: 'آيس شوكولاتة', desc: 'شوكولاتة باردة + حليب', price: 60, category: 'cold-coffee', img: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400' },
  { id: 'c09', name: 'آيس كوفي', desc: 'قهوة باردة + حليب + ثلج', price: 55, category: 'cold-coffee', img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400' },
  { id: 'c10', name: 'آيس كراميل لاتيه', desc: 'لاتيه بارد + كراميل', price: 70, category: 'cold-coffee', img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400' },

  /* ===== 3) شاي (10) ===== */
  { id: 't01', name: 'شاي أسود', desc: 'شاي أسود تقليدي', price: 25, category: 'tea', img: 'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=400' },
  { id: 't02', name: 'شاي أخضر', desc: 'شاي أخضر بالياسمين', price: 30, category: 'tea', img: 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?w=400' },
  { id: 't03', name: 'شاي بالنعناع', desc: 'شاي + نعناع طازة', price: 30, category: 'tea', img: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400' },
  { id: 't04', name: 'شاي كرك', desc: 'شاي بالحليب والبهارات', price: 45, category: 'tea', img: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400' },
  { id: 't05', name: 'شاي فواكه', desc: 'شاي بنكهات فواكه', price: 35, category: 'tea', img: 'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=400' },
  { id: 't06', name: 'شاي أخضر بالنعناع', desc: 'شاي أخضر + نعناع', price: 32, category: 'tea', img: 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?w=400' },
  { id: 't07', name: 'شاي بالليمون', desc: 'شاي أسود + ليمون', price: 30, category: 'tea', img: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400' },
  { id: 't08', name: 'شاي أخضر بالليمون', desc: 'شاي أخضر + ليمون', price: 32, category: 'tea', img: 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?w=400' },
  { id: 't09', name: 'شاي بالحليب', desc: 'شاي أسود + حليب', price: 35, category: 'tea', img: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400' },
  { id: 't10', name: 'شاي بالزنجبيل', desc: 'شاي أخضر + زنجبيل', price: 35, category: 'tea', img: 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?w=400' },

  /* ===== 4) ماتشا (10) ===== */
  { id: 'm01', name: 'ماتشا لاتيه', desc: 'ماتشا + حليب مبخر', price: 75, category: 'matcha', img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400', featured: true },
  // ماتشا لاتيه — مميز

  { id: 'm02', name: 'آيس ماتشا لاتيه', desc: 'ماتشا + حليب بارد + ثلج', price: 80, category: 'matcha', img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400' },
  { id: 'm03', name: 'ماتشا شوت', desc: 'شوت ماتشا مركّز', price: 50, category: 'matcha', img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400' },
  { id: 'm04', name: 'ماتشا فرابيه', desc: 'ماتشا مخفوقة مع ثلج', price: 85, category: 'matcha', img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400' },
  { id: 'm05', name: 'ماتشا بالليمون', desc: 'ماتشا + ليمون', price: 70, category: 'matcha', img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400' },
  { id: 'm06', name: 'آيس ماتشا بالفراولة', desc: 'ماتشا + فراولة + ثلج', price: 85, category: 'matcha', img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400' },
  { id: 'm07', name: 'ماتشا بالشوكولاتة', desc: 'ماتشا + شوكولاتة', price: 80, category: 'matcha', img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400' },
  { id: 'm08', name: 'ماتشا بالعسل', desc: 'ماتشا + عسل', price: 75, category: 'matcha', img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400' },
  { id: 'm09', name: 'ماتشا بالمانجو', desc: 'ماتشا + مانجو', price: 85, category: 'matcha', img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400' },
  { id: 'm10', name: 'ماتشا بالتوت', desc: 'ماتشا + توت', price: 85, category: 'matcha', img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400' },

  /* ===== 5) مشروبات مصرية (10) ===== */
  { id: 'e01', name: 'عرقسوس', desc: 'عرقسوس بارد منعش', price: 30, category: 'egyptian', img: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=400' },
  { id: 'e02', name: 'تمر هندي', desc: 'تمر هندي بارد', price: 30, category: 'egyptian', img: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=400' },
  { id: 'e03', name: 'كركديه', desc: 'كركديه بارد أو ساخن', price: 30, category: 'egyptian', img: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=400' },
  { id: 'e04', name: 'خروب', desc: 'خروب بارد', price: 35, category: 'egyptian', img: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=400' },
  { id: 'e05', name: 'سحلب', desc: 'سحلب بالمكسرات', price: 50, category: 'egyptian', img: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=400' },
  { id: 'e06', name: 'حلبة', desc: 'حلبة بالحليب', price: 40, category: 'egyptian', img: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=400' },
  { id: 'e07', name: 'قرفة باللبن', desc: 'قرفة + حليب ساخن', price: 40, category: 'egyptian', img: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=400' },
  { id: 'e08', name: 'ينسون', desc: 'ينسون ساخن', price: 30, category: 'egyptian', img: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=400' },
  { id: 'e09', name: 'حمص الشام', desc: 'حمص الشام ساخن', price: 35, category: 'egyptian', img: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=400' },
  { id: 'e10', name: 'سوبيا', desc: 'سوبيا بجوز الهند', price: 45, category: 'egyptian', img: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=400' },

  /* ===== 6) حلويات (10) ===== */
  { id: 'd01', name: 'تشيز كيك', desc: 'تشيز كيك نيويورك', price: 65, category: 'desserts', img: 'https://images.unsplash.com/photo-1533134242453-ee8b1d67e6b3?w=400', featured: true },
  // تشيز كيك — مميز

  { id: 'd02', name: 'كرواسون', desc: 'كرواسون فرنسي', price: 40, category: 'desserts', img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400' },
  { id: 'd03', name: 'براوني', desc: 'براوني شوكولاتة', price: 55, category: 'desserts', img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400' },
  { id: 'd04', name: 'كيك شوكولاتة', desc: 'كيك شوكولاتة طبقات', price: 60, category: 'desserts', img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400' },
  { id: 'd05', name: 'تيراميسو', desc: 'تيراميسو إيطالي', price: 70, category: 'desserts', img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400' },
  { id: 'd06', name: 'كوكيز', desc: 'كوكيز شوكولاتة تشيب', price: 30, category: 'desserts', img: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400' },
  { id: 'd07', name: 'دونات', desc: 'دونات بالشوكولاتة', price: 35, category: 'desserts', img: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400' },
  { id: 'd08', name: 'مافن', desc: 'مافن بالتوت', price: 40, category: 'desserts', img: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400' },
  { id: 'd09', name: 'كيك جزر', desc: 'كيك جزر بالقرفة', price: 55, category: 'desserts', img: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=400' },
  { id: 'd10', name: 'بسبوسة', desc: 'بسبوسة بالقشطة', price: 45, category: 'desserts', img: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=400' },

  /* ===== 7) شيشة (10) ===== */
  { id: 's01', name: 'شيشة تفاح', desc: 'معسل تفاح كلاسيك', price: 90, category: 'shisha', img: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400' },
  { id: 's02', name: 'شيشة عنب', desc: 'معسل عنب بالنعناع', price: 90, category: 'shisha', img: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400' },
  { id: 's03', name: 'شيشة ليمون نعناع', desc: 'معسل ليمون بالنعناع', price: 95, category: 'shisha', img: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400' },
  { id: 's04', name: 'شيشة بطيخ', desc: 'معسل بطيخ بالنعناع', price: 95, category: 'shisha', img: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400' },
  { id: 's05', name: 'شيشة ميكس فواكه', desc: 'خلطة فواكه استوائية', price: 100, category: 'shisha', img: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400' },
  { id: 's06', name: 'شيشة فراولة', desc: 'معسل فراولة', price: 95, category: 'shisha', img: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400' },
  { id: 's07', name: 'شيشة مانجو', desc: 'معسل مانجو', price: 95, category: 'shisha', img: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400' },
  { id: 's08', name: 'شيشة خوخ', desc: 'معسل خوخ', price: 95, category: 'shisha', img: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400' },
  { id: 's09', name: 'شيشة عنب توت', desc: 'معسل عنب + توت', price: 100, category: 'shisha', img: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400' },
  { id: 's10', name: 'شيشة ميكس توت', desc: 'خلطة توت مشكل', price: 100, category: 'shisha', img: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400' }
];

// ============================================
// أسماء الفئات بالعربي
// ============================================

const CATEGORIES = {
  'all': 'الكل',
  // كل الأصناف

  'hot-coffee': 'قهوة ساخنة',
  'cold-coffee': 'قهوة باردة',
  'tea': 'شاي',
  'matcha': 'ماتشا',
  'egyptian': 'مشروبات مصرية',
  'desserts': 'حلويات',
  'shisha': 'شيشة'
};