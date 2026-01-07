export interface Project {
  id: string
  title: string
  titleAr?: string
  category: "residential" | "offices" | "commercial" | "hotel"
  image: string
  year: number
  description?: string
  descriptionAr?: string
  gallery: string[]
  scope: string[]
  scopeAr?: string[]
}

export const allProjects: Project[] = [
  // Real Projects (First in list - show in home page)
  {
    id: "res-dar-al-arkan",
    title: "DAR AL ARKAN & DAR UL MUSHAIR",
    titleAr: "دار الأركان ودار المشاعر",
    category: "residential",
    image: "/dar-ul-arkan-1.png",
    year: 2024,
    description:
      "Luxury residential complex in Azizia, Makkah featuring premium ACP cladding panels, perforated aluminum mesh facade, and advanced glazing systems with internal partitioning.",
    descriptionAr:
      "مجمع سكني فاخر في العزيزية، مكة المكرمة يتميز بلوحات تكسية ACP فاخرة، واجهة من شبك الألومنيوم المثقب، وأنظمة تزجيج متقدمة مع تقسيمات داخلية.",
    gallery: ["/dar-ul-arkan-1.png", "/dar-ul-arkan-2.png"],
    scope: [
      "ACP Cladding Panels: Premium installation",
      "Perforated Aluminum Mesh: Decorative and functional facade",
      "Curtain Wall Glazing: Energy-efficient systems",
      "Internal Glass Partitions: Modern spaces",
      "Windows: High-performance installation",
    ],
    scopeAr: [
      "لوحات تكسية ACP: تركيب فاخر",
      "شبك الألومنيوم المثقب: واجهة زخرفية وعملية",
      "الزجاج ذو الجدران الزجاجية: أنظمة فعالة",
      "التقسيمات الزجاجية الداخلية: مساحات حديثة",
      "النوافذ: تركيب عالي الأداء",
    ],
  },
  {
    id: "com-seven",
    title: "SEVEN - Saudi Entertainment Venture",
    titleAr: "سيفن - مشروع الترفيه السعودي",
    category: "commercial",
    image: "/projects/seven-1.jpg",
    year: 2025,
    description:
      "Premium entertainment complex in Yanbu featuring advanced architectural design with innovative structural solutions including canopy systems and modern facade cladding.",
    descriptionAr: "مجمع ترفيه فاخر في ينبع يتميز بتصميم معماري متقدم مع حلول إنشائية مبتكرة.",
    gallery: ["/projects/seven-1.jpg", "/projects/seven-2.jpg", "/projects/seven-3.jpg", "/projects/seven-4.jpg"],
    scope: [
      "Canopy Installation: 6,500 m²",
      "Cladding Sheets: 5,500 m²",
      "Louver System: 2,200 m²",
      "Curtain Wall Glazing: 5,500 m²",
    ],
    scopeAr: [
      "تركيب الكنوبي: 6,500 متر مربع",
      "ألواح التكسية: 5,500 متر مربع",
      "نظام الشرائح: 2,200 متر مربع",
      "الزجاج ذو الجدران الزجاجية: 5,500 متر مربع",
    ],
  },

  // Dummy Projects (for home preview)
  {
    id: "res-dummy-1",
    title: "Luxury Waterfront Homes",
    titleAr: "منازل فاخرة على الواجهة المائية",
    category: "residential",
    image: "/luxury-residential-homes-waterfront.jpg",
    year: 2024,
    description: "Exclusive waterfront residential development.",
    descriptionAr: "مشروع سكني حصري على الواجهة المائية.",
    gallery: [
      "/luxury-residential-homes-waterfront.jpg",
      "/modern-apartment-complex-residential.jpg",
      "/residential-community-development.jpg",
    ],
    scope: ["45 luxury villas", "Waterfront landscaping", "Private marina", "24/7 security", "Retail facilities"],
    scopeAr: ["45 فيلا فاخرة", "تنسيق الحدائق", "مرسى خاص", "أمان 24/7", "مرافق البيع"],
  },
  {
    id: "off-dummy-1",
    title: "Tech Innovation Hub",
    titleAr: "مركز الابتكار التكنولوجي",
    category: "offices",
    image: "/modern-tech-office-design.jpg",
    year: 2024,
    description: "Modern tech hub for innovation and collaboration.",
    descriptionAr: "مركز تقني حديث للابتكار والتعاون.",
    gallery: ["/modern-tech-office-design.jpg", "/corporate-office-headquarters.jpg", "/modern-downtown-office.png"],
    scope: ["Open-plan design", "Incubation spaces", "Networking facilities", "Collaborative zones", "Innovation labs"],
    scopeAr: ["تصميم مفتوح", "مساحات حاضنة", "مرافق شبكات", "مناطق تعاونية", "معامل الابتكار"],
  },
  {
    id: "hot-dummy-1",
    title: "Luxury Five-Star Resort",
    titleAr: "منتجع خمس نجوم فاخر",
    category: "hotel",
    image: "/luxury-5-star-resort-hotel.jpg",
    year: 2024,
    description: "Ultra-luxury resort with world-class amenities.",
    descriptionAr: "منتجع فائق الفخامة مع مرافق عالمية المستوى.",
    gallery: [
      "/luxury-5-star-resort-hotel.jpg",
      "/beachfront-boutique-hotel.jpg",
      "/urban-hotel-conference-center.jpg",
    ],
    scope: ["500+ luxury suites", "Fine dining", "Spa center", "Golf course", "Private beach"],
    scopeAr: ["أكثر من 500 جناح", "طعام فاخر", "منتجع صحي", "ملعب جولف", "شاطئ خاص"],
  },

  // Additional projects per category (for dedicated pages)
  {
    id: "res-2",
    title: "Modern Apartment Complex",
    titleAr: "مجمع سكني حديث",
    category: "residential",
    image: "/modern-apartment-complex-residential.jpg",
    year: 2024,
    description: "Contemporary apartment complex with sustainable design.",
    descriptionAr: "مجمع سكني معاصر بتصميم مستدام.",
    gallery: [
      "/modern-apartment-complex-residential.jpg",
      "/residential-community-development.jpg",
      "/luxury-residential-homes-waterfront.jpg",
    ],
    scope: ["600 units", "Rooftop gardens", "Smart technology", "Underground parking", "Community center"],
    scopeAr: ["600 وحدة", "حدائق السطح", "تقنية ذكية", "موقف تحت الأرض", "مركز مجتمعي"],
  },
  {
    id: "res-3",
    title: "Riverside Community",
    titleAr: "مجتمع على ضفاف النهر",
    category: "residential",
    image: "/residential-community-development.jpg",
    year: 2023,
    description: "Integrated community with mixed-use development.",
    descriptionAr: "مجتمع متكامل مع تطوير متعدد الاستخدام.",
    gallery: [
      "/residential-community-development.jpg",
      "/modern-apartment-complex-residential.jpg",
      "/luxury-residential-homes-waterfront.jpg",
    ],
    scope: ["1000+ units", "Business district", "Schools", "Healthcare", "Recreation zones"],
    scopeAr: ["أكثر من 1000 وحدة", "منطقة أعمال", "مدارس", "رعاية صحية", "مناطق ترفيه"],
  },
  {
    id: "off-2",
    title: "Downtown Office Complex",
    titleAr: "مجمع مكاتب وسط المدينة",
    category: "offices",
    image: "/modern-downtown-office.png",
    year: 2024,
    description: "State-of-the-art office complex in downtown.",
    descriptionAr: "مجمع مكاتب متطور في قلب المدينة.",
    gallery: ["/modern-downtown-office.png", "/modern-tech-office-design.jpg", "/corporate-office-headquarters.jpg"],
    scope: ["500,000 sqft", "5-story building", "Conference rooms", "High-speed internet", "HVAC systems"],
    scopeAr: ["500,000 قدم مربع", "مبنى 5 طوابق", "قاعات المؤتمرات", "إنترنت سريع", "أنظمة HVAC"],
  },
  {
    id: "off-3",
    title: "Corporate Headquarters",
    titleAr: "المقر الرئيسي",
    category: "offices",
    image: "/corporate-office-headquarters.jpg",
    year: 2023,
    description: "Prestigious corporate headquarters with executive suites.",
    descriptionAr: "مقر شركة مرموق مع أجنحة تنفيذية.",
    gallery: ["/corporate-office-headquarters.jpg", "/modern-tech-office-design.jpg", "/modern-downtown-office.png"],
    scope: ["15-story building", "Executive suites", "Auditorium", "Branded lobby", "Parking complex"],
    scopeAr: ["مبنى 15 طابق", "أجنحة تنفيذية", "قاعة مؤتمرات", "لوبي مميز", "مجمع مواقف"],
  },
  {
    id: "com-2",
    title: "Retail & Entertainment Hub",
    titleAr: "مركز التجزئة والترفيه",
    category: "commercial",
    image: "/retail-entertainment-shopping-mall.jpg",
    year: 2024,
    description: "Large-scale retail and entertainment complex.",
    descriptionAr: "مجمع تجزئة وترفيه كبير الحجم.",
    gallery: [
      "/retail-entertainment-shopping-mall.jpg",
      "/shopping-mall-interior-design.jpg",
      "/entertainment-complex-facade.jpg",
    ],
    scope: ["80,000 m²", "5 anchor stores", "Cinema", "50+ restaurants", "3,000 parking spaces"],
    scopeAr: ["80,000 متر مربع", "5 متاجر رئيسية", "سينما", "50+ مطعم", "3000 موقف سيارات"],
  },
  {
    id: "com-3",
    title: "Medical & Health Complex",
    titleAr: "مجمع طبي وصحي",
    category: "commercial",
    image: "/modern-medical-hospital-complex.jpg",
    year: 2024,
    description: "State-of-the-art medical facility.",
    descriptionAr: "منشأة طبية متطورة.",
    gallery: ["/modern-medical-hospital-complex.jpg", "/hospital-operating-room.jpg", "/medical-clinic-interior.jpg"],
    scope: ["200+ beds", "15+ departments", "8 operation theaters", "24/7 emergency", "Advanced diagnostics"],
    scopeAr: ["200+ سرير", "15+ قسم", "8 غرف عمليات", "طوارئ 24/7", "تشخيص متقدم"],
  },
  {
    id: "hot-2",
    title: "Boutique Beachfront Hotel",
    titleAr: "فندق بوتيك على الشاطئ",
    category: "hotel",
    image: "/beachfront-boutique-hotel.jpg",
    year: 2024,
    description: "Intimate beachfront boutique hotel.",
    descriptionAr: "فندق بوتيك حميمي على الشاطئ.",
    gallery: [
      "/beachfront-boutique-hotel.jpg",
      "/urban-hotel-conference-center.jpg",
      "/luxury-5-star-resort-hotel.jpg",
    ],
    scope: ["150 designer suites", "Beach restaurant", "Infinity pool", "Spa", "Water sports"],
    scopeAr: ["150 جناح مصمم", "مطعم شاطئي", "حمام لانهائي", "منتجع صحي", "ألعاب مائية"],
  },
  {
    id: "hot-3",
    title: "Urban Hotel & Conference Center",
    titleAr: "فندق ومركز مؤتمرات",
    category: "hotel",
    image: "/urban-hotel-conference-center.jpg",
    year: 2023,
    description: "Modern urban hotel with conference facilities.",
    descriptionAr: "فندق حضري حديث مع مرافق مؤتمرات.",
    gallery: [
      "/urban-hotel-conference-center.jpg",
      "/luxury-5-star-resort-hotel.jpg",
      "/beachfront-boutique-hotel.jpg",
    ],
    scope: ["350 rooms", "40,000 sqft conference", "15 meeting rooms", "Multi-cuisine restaurants", "Rooftop bar"],
    scopeAr: ["350 غرفة", "40,000 قدم مربع", "15 قاعة اجتماعات", "مطاعم متعددة", "بار على السطح"],
  },
]
