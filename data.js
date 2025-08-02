// بيانات المنتجات والأقسام - سهولة التعديل والإضافة

// الأقسام
const categories = [
  {
    id: "bedroom",
    name: "غرف النوم",
    description: "أطقم غرف نوم فاخرة مصنوعة من أجود أنواع الخشب",
    icon: "🛏️",
  },
  {
    id: "living",
    name: "غرف المعيشة",
    description: "أثاث صالات عصري وكلاسيكي لراحة العائلة",
    icon: "🛋️",
  },
  {
    id: "office",
    name: "المكاتب",
    description: "أثاث مكتبي أنيق ومريح لبيئة عمل مثالية",
    icon: "🏢",
  },
];

// المنتجات
const products = [
  // غرف النوم
  {
    id: 1,
    name: "طقم غرفة نوم ملكي",
    category: "bedroom",
    price: 45000,
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",
    description:
      "طقم غرفة نوم فاخر مكون من سرير كينج سايز، دولاب 6 أبواب، وكمود جانبي",
    features: [
      "خشب زان طبيعي",
      "تصميم كلاسيكي فاخر",
      "مقابض معدنية مذهبة",
      "ضمان 5 سنوات",
    ],
  },
  {
    id: 2,
    name: "طقم غرفة نوم عصري",
    category: "bedroom",
    price: 35000,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&h=600&fit=crop",
    description: "طقم غرفة نوم بتصميم عصري مكون من سرير، دولاب، تسريحة مع مرآة",
    features: [
      "خشب MDF عالي الجودة",
      "تصميم مودرن أنيق",
      "إضاءة LED مدمجة",
      "ضمان 3 سنوات",
    ],
  },

  // غرف المعيشة
  {
    id: 3,
    name: "طقم صالة كاملة",
    category: "living",
    price: 55000,
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",
    description: "طقم صالة فاخر مكون من كنبة 3+2+1، طاولة وسط، ومكتبة تلفزيون",
    features: [
      "خشب بلوط طبيعي",
      "قماش مقاوم للبقع",
      "تصميم قابل للتخصيص",
      "ضمان 5 سنوات",
    ],
  },
  {
    id: 4,
    name: "مكتبة تلفزيون مودرن",
    category: "living",
    price: 18000,
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",
    description: "مكتبة تلفزيون عصرية مع وحدات تخزين مخفية وإضاءة LED",
    features: [
      "خشب MDF مقاوم للرطوبة",
      "أدراج منزلقة ناعمة",
      "فتحات لتمرير الكابلات",
      "ضمان سنتين",
    ],
  },

  // المكاتب
  {
    id: 5,
    name: "مكتب تنفيذي فاخر",
    category: "office",
    price: 25000,
    image:
      "https://images.unsplash.com/photo-1541558869434-2840d308329a?w=800&h=600&fit=crop",
    description: "مكتب تنفيذي بتصميم كلاسيكي مع أدراج جانبية وتفاصيل نحاسية",
    features: [
      "خشب جوز طبيعي",
      "سطح مكتب واسع",
      "أقفال آمنة للأدراج",
      "ضمان 3 سنوات",
    ],
  },
  {
    id: 6,
    name: "كرسي مكتبي جلد طبيعي",
    category: "office",
    price: 12000,
    image:
      "https://images.unsplash.com/photo-1541558869434-2840d308329a?w=800&h=600&fit=crop",
    description: "كرسي مكتبي مريح مصنوع من الجلد الطبيعي مع قاعدة خشبية",
    features: [
      "جلد طبيعي فاخر",
      "قابل للدوران والارتفاع",
      "مسند ظهر مريح",
      "ضمان سنتين",
    ],
  },
];

// دوال المساعدة
function getProductsByCategory(categoryId) {
  if (categoryId === "all") {
    return products;
  }
  return products.filter((product) => product.category === categoryId);
}

function formatPrice(price) {
  return new Intl.NumberFormat("ar-EG", {
    style: "currency",
    currency: "EGP",
    minimumFractionDigits: 0,
  }).format(price);
}

function getCategoryName(categoryId) {
  const category = categories.find((cat) => cat.id === categoryId);
  return category ? category.name : "";
}
