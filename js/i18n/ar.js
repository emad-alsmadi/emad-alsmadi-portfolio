// Arabic translations
const ar = {
  // Navigation
  nav: {
    home: 'الرئيسية',
    about: 'من أنا',
    skills: 'المهارات',
    projects: 'المشاريع',
    experience: 'الخبرة',
    contact: 'تواصل',
  },

  // Theme Toggle
  theme: {
    switchToLight: 'التبديل إلى الوضع الفاتح',
    switchToDark: 'التبديل إلى الوضع الداكن',
  },

  // Hero Section
  hero: {
    greeting: 'مرحباً، أنا',
    title: 'عماد الصمادي',
    subtitle: 'مهندس برمجيات متكامل',
    description:
      'أبني تطبيقات ويب قابلة للتوسع، وحلول رقمية ذكية، وتجارب مستخدم حديثة تحل مشاكل واقعية.',
    exploreProjects: 'استكشف مشاريعي',
    contactMe: 'تواصل معي',
    downloadCV: 'تحميل السيرة الذاتية',
  },

  // About Section
  about: {
    label: 'من أنا',
    title: 'من أنا',
    description1:
      'أنا مهندس برمجيات متكامل شغوف ببناء تطبيقات ويب موثوقة وقابلة للتوسع وتركز على المستخدم. مع أكثر من 3 سنوات من الخبرة، حظيت بامتياز العمل على مشاريع متنوعة تتراوح من منصات التجارة الإلكترونية إلى أنظمة إدارة الرعاية الصحية.',
    description2:
      'تمتد خبرتي عبر مجموعة التطوير بأكملها - من إنشاء واجهات أمامية متجاوبة وسهلة الوصول باستخدام React و Next.js، إلى بناء واجهات برمجية خلفية قوية باستخدام Node.js و Express، إلى تصميم مخططات قواعد بيانات فعالة باستخدام MongoDB.',
    description3:
      'أؤمن بكتابة كود نظيف وقابل للصيانة واتباع أفضل الممارسات. أنا أتعلم باستمرار تقنيات وأساليب جديدة للبقاء في طليعة تطوير الويب.',
    features: {
      frontend: {
        title: 'هندسة الواجهة الأمامية',
        desc: 'إنشاء واجهات جميلة ومتجاوبة',
      },
      backend: {
        title: 'تطوير الخلفية',
        desc: 'بناء حلول قابلة للتوسع على جانب الخادم',
      },
      api: {
        title: 'تكامل REST API',
        desc: 'ربط الأنظمة والخدمات',
      },
      database: {
        title: 'تصميم قواعد البيانات',
        desc: 'نمذجة هياكل البيانات الفعالة',
      },
      auth: {
        title: 'المصادقة و RBAC',
        desc: 'تأمين التطبيقات بالوصول القائم على الأدوار',
      },
      performance: {
        title: 'تحسين الأداء',
        desc: 'بناء تطبيقات سريعة وفعالة',
      },
    },
    stats: {
      years: 'سنوات خبرة',
      projects: 'مشاريع مكتملة',
      tech: 'تقنيات',
      learning: 'تعلم ونمو',
    },
  },

  // Skills Section
  skills: {
    label: 'الخبرة التقنية',
    title: 'المهارات والتقنيات',
    categories: {
      frontend: {
        title: 'تطوير الواجهة الأمامية',
        skills: [
          'HTML5',
          'CSS3',
          'JavaScript',
          'TypeScript',
          'React.js',
          'Next.js',
          'Tailwind CSS',
          'Redux Toolkit',
        ],
      },
      backend: {
        title: 'تطوير الخلفية',
        skills: [
          'Node.js',
          'Express.js',
          'REST APIs',
          'JWT Authentication',
          'Role-Based Access Control',
        ],
      },
      database: {
        title: 'قواعد البيانات',
        skills: ['MongoDB', 'Mongoose', 'MySQL', 'SQL'],
      },
      tools: {
        title: 'الأدوات والهندسة',
        skills: [
          'Git',
          'GitHub',
          'Linux',
          'Postman',
          'ESLint',
          'Prettier',
          'Agile Development',
          'Requirements Analysis',
        ],
      },
    },
  },

  // Projects Section
  projects: {
    label: 'معرض الأعمال',
    title: 'المشاريع المميزة',
    filters: {
      all: 'الكل',
      fullstack: 'متكامل',
      frontend: 'واجهة أمامية',
      ecommerce: 'تجارة إلكترونية',
      healthcare: 'رعاية صحية',
      ai: 'ذكاء اصطناعي',
    },
    featured: 'مميز',
    liveDemo: 'عرض مباشر',
    github: 'GitHub',
    items: {
      trendvaulta: {
        category: 'منصة تجارة إلكترونية',
        description:
          'منصة تجارة إلكترونية متكاملة تضم واجهة متجر للعملاء ولوحة تحكم إدارية و REST API مشترك.',
        features: [
          'كتالوج المنتجات',
          'سلة التسوق',
          'إدارة الطلبات',
          'تكامل الدفع',
          'RBAC',
        ],
      },
      unijoy: {
        category: 'منصة الفعاليات',
        description:
          'منصة اكتشاف وإدارة فعاليات جامعية تربط بين الطلاب ومضيفي الفعاليات والمسؤولين.',
        features: [
          'اكتشاف الفعاليات',
          'استضافة الفعاليات',
          'إدارة الأماكن',
          'لوحات تحكم الأدوار',
          'مدفوعات Stripe',
        ],
      },
      syrhealth: {
        category: 'منصة رعاية صحية',
        description:
          'منصة إدارة رعاية صحية رقمية تدعم المرضى والأطباء والمسؤولين والسكرتارية ومستخدمي إدخال البيانات من خلال سير عمل قائم على الأدوار.',
        features: [
          'مصادقة متعددة الأدوار',
          'RBAC',
          'المواعيد',
          'السجلات الطبية',
          'ثنائي اللغة',
          'RTL/LTR',
        ],
      },
      ibtisama: {
        category: 'منصة رعاية صحية',
        description:
          'منصة عيادة أسنان عربية RTL تسمح للمرضى باستكشاف الخدمات وأطباء الأسنان وعرض مواعيد التوفر وحجز المواعيد.',
        features: [
          'حجز المواعيد',
          'إدارة أطباء الأسنان',
          'إدارة التوفر',
          'دعم RTL',
        ],
      },
      lifeos: {
        category: 'إنتاجية بالذكاء الاصطناعي',
        description:
          'منصة إنتاجية وإدارة شخصية مصممة لتنظيم الأهداف وتتبع التقدم من خلال تسلسل هرمي مرن.',
        features: [
          'الأهداف والموضوعات',
          'إدارة المهام',
          'تتبع العادات',
          'التخطيط بالذكاء الاصطناعي',
          'ثنائي اللغة',
        ],
      },
      lawaen: {
        category: 'لوحة تحكم أعمال',
        description:
          'لوحة تحكم إدارية مصممة للتحليلات والعمليات الداخلية وسير عمل الأعمال.',
        features: ['التحليلات', 'العمليات', 'سير عمل الأعمال'],
      },
      dentalclinic: {
        category: 'منصة رعاية صحية',
        description: 'موقع عيادة لحجز المواعيد الطبية وإدارة وعرض الحجوزات.',
        features: ['حجز المواعيد', 'إدارة الحجوزات'],
      },
    },
  },

  // Experience Section
  experience: {
    label: 'المسار المهني',
    title: 'الخبرة المهنية',
    current: 'الحالي',
    jobs: {
      llill: {
        title: 'مهندس برمجيات / مهندس واجهة أمامية',
        company: 'llill',
        date: 'نوفمبر 2025 – الحالي',
        responsibilities: [
          'قدت هندسة الواجهة الأمامية لـ JobZine، منصة توظيف قائمة على الأدوار.',
          'صممت لوحات تحكم واعية بالأذونات ومسارات محمية باستخدام Next.js middleware وجلسات كوكيز.',
          'نفذت تجارب عربية/إنجليزية مع توجيه واعٍ باللغة والتحقق.',
          'حسنت SEO وأداء الصفحة من خلال استراتيجيات العرض على الخادم وتحميل الأصول المحسن.',
        ],
      },
      freelance: {
        title: 'مهندس برمجيات مستقل',
        company: 'مستقل',
        date: 'يناير 2023 – الحالي',
        responsibilities: [
          'طورت تطبيقات ويب باستخدام React.js و Next.js و Node.js والتقنيات الخلفية ذات الصلة.',
          'صممت معماريات واجهة أمامية قابلة لإعادة الاستخدام للوحات التحكم ومنصات الحجز واللوحات الإدارية.',
          'تكاملت REST APIs وتدفقات المصادقة والتوجيه المحمي والواجهات المتجاوبة.',
          'حسنت قابلية الصيانة والأداء من خلال نمطية المكونات والاستيرادات الديناميكية.',
        ],
      },
    },
  },

  // Education Section
  education: {
    title: 'التعليم',
    degree: 'بكالوريوس في هندسة المعلومات والاتصالات',
    university: 'جامعة اليرموك الخاصة',
    year: '2026',
    certificationsTitle: 'الشهادات',
    certifications: [
      { name: 'تطوير تطبيقات الواجهة الأمامية مع React', issuer: 'IBM' },
      {
        name: 'مقدمة في تطوير الويب مع HTML و CSS و JavaScript',
        issuer: 'IBM',
      },
      { name: 'مقدمة في الحاسوب', issuer: 'Microsoft' },
    ],
  },

  // Contact Section
  contact: {
    label: 'تواصل معي',
    title: 'لنقم ببناء شيء رائع معاً',
    description:
      'أنا مهتم دائماً بمناقشة الفرص الجديدة والمشاريع المبتكرة والتعاون. لا تتردد في التواصل!',
    email: 'البريد الإلكتروني',
    whatsapp: 'واتساب',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    whatsapp: 'واتساب',
    ctaTitle: 'مستعد للتعاون؟',
    ctaDescription: 'لنناقش مشروعك ونرى كيف يمكننا العمل معاً لتحقيق أفكارك.',
    sendEmail: 'إرسال بريد إلكتروني',
  },

  // Footer
  footer: {
    title: 'عماد الصمادي',
    subtitle: 'مهندس برمجيات متكامل',
    message: 'بناء تطبيقات ويب قابلة للتوسع وحلول رقمية ذكية.',
    quickLinks: 'روابط سريعة',
    connect: 'تواصل',
    copyright: 'جميع الحقوق محفوظة.',
    tagline: 'صنع بالدقة والشغف.',
  },
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ar;
} else {
  window.translations = window.translations || {};
  window.translations.ar = ar;
}
