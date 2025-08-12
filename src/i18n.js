import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      // Navigation
      nav: {
        home: "Home",
        about: "About",
        services: "Services",
        achievements: "Achievements",
        contact: "Contact"
      },
      // Hero Section
      hero: {
        title: "AQAR PLUS",
        subtitle: "Real Estate Excellence",
        description: "Your trusted partner in real estate success since 2018. We transform dreams into reality with innovative solutions and expert guidance.",
        cta: "Discover More",
        stats: {
          projects: "Projects Marketed",
          experience: "Years of Experience",
          clients: "Satisfied Clients"
        }
      },
      // About Section
      about: {
        title: "About the Chairman",
        chairman: "Eng. Hamdy Saloma",
        description: "Holding a Bachelor's degree in Civil Engineering, Eng. Hamdy has served as a consultant for numerous state residential projects such as Dar Misr El-Andalus buildings. He has also been a consultant for various investment projects in Beit El Watan districts. He is certified as a Professional Project Manager by the American Project Management Institute and has delivered numerous training courses in sales and marketing skills.",
        journey: "Our Journey",
        journeyText: "Our story began in 2018, launching under the name Mazid Real Estate Marketing. Since then, we have embarked on a journey of continuous success, becoming a trusted success partner for many developers in New Capital, New Cairo, North Coast, and Ain Sokhna. In 2024, driven by the fast-paced evolution of the real estate market, we rebranded to AQAR PLUS Real Estate Marketing, embracing a new identity, a fresh vision, and higher ambitions. We welcomed new success partners, expanded our services, and strengthened our market presence."
      },
      // Achievements Section
      achievements: {
        title: "Key Milestones",
        milestones: [
          "Organized high-profile real estate exhibitions, most notably Beity Scape – The First Beit El Watan Real Estate Exhibition.",
          "Signed cooperation protocols with major associations, including the New Cairo Developers Association.",
          "Secured exclusive sales agreements with several renowned developers.",
          "Featured in prominent media outlets, including Al-Nahar TV, Sada El-Balad TV, and Al-Hadath Al-Youm.",
          "Achieved record sales with multiple developers."
        ]
      },
      // Services Section
      services: {
        title: "Our Services",
        list: [
          "Sales management and negotiations until deal closure.",
          "Engineering consultancy.",
          "Investment and real estate advisory backed by in-depth market studies.",
          "Innovative marketing strategies including digital, on-ground, and media campaigns.",
          "Real estate unit pricing.",
          "Mortgage financing services.",
          "Full unit finishing services.",
          "Real estate exhibition organization."
        ]
      },
      // Stats Section
      stats: {
        title: "Our Achievements in Numbers",
        items: [
          "+63 marketed projects covering residential, commercial, administrative, medical, hospitality, and coastal sectors.",
          "Exclusive partnerships with top developers.",
          "Strong client base including investors, homebuyers, and corporate clients."
        ]
      },
      // Why Choose Us Section
      whyChoose: {
        title: "Why Choose AQAR PLUS",
        list: [
          "Legal review and transparency in all transactions.",
          "Strong after-sales services.",
          "Expert portfolio management.",
          "Strategic consultation for investors and buyers."
        ]
      },
      // Contact Section
      contact: {
        title: "Contact Us",
        phoneNumbers: [
          "+20 106 298 0109",
          "+20 114 501 5005"
        ],
        email: "info@aqarplus.com"
      },
      // Footer
      footer: {
        description: "AQAR PLUS - Your trusted partner in real estate excellence.",
        rights: "All rights reserved."
      }
    }
  },
  ar: {
    translation: {
      // Navigation
      nav: {
        home: "الرئيسية",
        about: "نبذة عنا",
        services: "خدماتنا",
        achievements: "إنجازاتنا",
        contact: "اتصل بنا"
      },
      // Hero Section
      hero: {
        title: "عقار بلس",
        subtitle: "التميز في العقارات",
        description: "شريكك الموثوق في النجاح العقاري منذ عام 2018. نحول الأحلام إلى حقيقة بحلول مبتكرة وإرشاد خبير.",
        cta: "اكتشف المزيد",
        stats: {
          projects: "مشروع مسوق",
          experience: "سنوات من الخبرة",
          clients: "عميل راض"
        }
      },
      // About Section
      about: {
        title: "نبذة عن رئيس مجلس الإدارة",
        chairman: "م. حمدي سلامة",
        description: "حاصل على بكالوريوس الهندسة المدنية، عمل م. حمدي كمستشار للعديد من المشاريع السكنية الحكومية مثل مباني دار مصر الأندلس. كما عمل مستشارًا لعدة مشاريع استثمارية في مناطق بيت الوطن. حاصل على شهادة مدير مشاريع محترف من المعهد الأمريكي لإدارة المشاريع وقدم العديد من الدورات التدريبية في مهارات المبيعات والتسويق.",
        journey: "رحلتنا",
        journeyText: "بدأت قصتنا في عام 2018 تحت اسم مزيد للتسويق العقاري. منذ ذلك الحين، بدأنا رحلة من النجاح المستمر، وأصبحنا شريك نجاح موثوق للعديد من المطورين في العاصمة الإدارية، القاهرة الجديدة، الساحل الشمالي، والعين السخنة. في عام 2024، وبفضل التطور السريع في سوق العقارات، أعدنا تسمية الشركة إلى عقار بلس للتسويق العقاري، مع هوية جديدة ورؤية أوسع وطموحات أعلى. استقبلنا شركاء نجاح جدد، ووسعنا خدماتنا، وعززنا وجودنا في السوق."
      },
      // Achievements Section
      achievements: {
        title: "أهم إنجازاتنا",
        milestones: [
          "تنظيم معارض عقارية رفيعة المستوى، وأبرزها بيتي سكيب – أول معرض عقاري لمنطقة بيت الوطن.",
          "توقيع بروتوكولات تعاون مع جمعيات كبرى، بما في ذلك جمعية مطوري القاهرة الجديدة.",
          "الحصول على اتفاقيات مبيعات حصرية مع عدد من المطورين المرموقين.",
          "الظهور في وسائل الإعلام البارزة، بما في ذلك قناة النهار، صدى البلد، والحدث اليوم.",
          "تحقيق مبيعات قياسية مع عدة مطورين."
        ]
      },
      // Services Section
      services: {
        title: "خدماتنا",
        list: [
          "إدارة المبيعات والمفاوضات حتى إتمام الصفقة.",
          "الاستشارات الهندسية.",
          "الاستشارات الاستثمارية والعقارية المدعومة بدراسات سوق متعمقة.",
          "استراتيجيات التسويق المبتكرة بما في ذلك الحملات الرقمية والميدانية والإعلامية.",
          "تسعير الوحدات العقارية.",
          "خدمات التمويل العقاري.",
          "خدمات التشطيب الكامل للوحدات.",
          "تنظيم المعارض العقارية."
        ]
      },
      // Stats Section
      stats: {
        title: "إنجازاتنا بالأرقام",
        items: [
          "+63 مشروع مسوق تغطي القطاعات السكنية والتجارية والإدارية والطبية والفندقية والساحلية.",
          "شراكات حصرية مع كبار المطورين.",
          "قاعدة عملاء قوية تشمل المستثمرين والمشترين والأفراد والشركات."
        ]
      },
      // Why Choose Us Section
      whyChoose: {
        title: "لماذا تختار عقار بلس",
        list: [
          "المراجعة القانونية والشفافية في جميع المعاملات.",
          "خدمات ما بعد البيع القوية.",
          "إدارة المحافظ الاستثمارية باحترافية.",
          "الاستشارات الإستراتيجية للمستثمرين والمشترين."
        ]
      },
      // Contact Section
      contact: {
        title: "اتصل بنا",
        phoneNumbers: [
          "+20 106 298 0109",
          "+20 114 501 5005"
        ],
        email: "info@aqarplus.com"
      },
      // Footer
      footer: {
        description: "عقار بلس - شريكك الموثوق في التميز العقاري.",
        rights: "جميع الحقوق محفوظة."
      }
    }
  }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources,
      lng: 'en',
      fallbackLng: 'en',
      interpolation: {
        escapeValue: false
      }
    });

export default i18n;
