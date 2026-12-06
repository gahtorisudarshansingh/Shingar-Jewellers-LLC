export type CollectionFilter = 'all' | 'bridal' | 'everyday' | 'gifting' | 'investment';

export type JewelryMotif = 'necklace' | 'bangle' | 'jhumka' | 'ring' | 'chain' | 'coin' | 'interior';

export interface CollectionItem {
  id: string;
  name: string;
  nameAr: string;
  shortDescription: string;
  shortDescriptionAr: string;
  modalDescription: string;
  modalDescriptionAr: string;
  categories: Exclude<CollectionFilter, 'all'>[];
  image: string;
  objectPosition: string;
  alt: string;
  altAr: string;
  motif: JewelryMotif;
  whatsappCategoryLabel: string;
}

export interface DayHours {
  dayIndex: number; // 0 = Sunday ... 6 = Saturday
  dayName: string;
  dayNameAr: string;
  openHour: number; // 24h in Asia/Dubai
  openMinute: number;
  closeHour: number; // 24h in Asia/Dubai
  closeMinute: number;
  display: string;
  displayAr: string;
}

export const SITE_CONFIG = {
  business: {
    displayName: 'Shingar Jewellers',
    displayNameAr: 'مجوهرات شنغار',
    brandFirst: 'Shingar',
    brandSecond: 'JEWELLERS',
    legalName: 'Shingar Jewellers LLC',
    legalNameAr: 'مجوهرات شنغار ذ.م.م',
    category: 'Retail gold and bridal jewellery',
    categoryAr: 'متجر ذهب ومجوهرات أعراس بالتجزئة',
    trustLine: 'Listed on the Dubai City of Gold directory (Dubai Jewellery Group network)',
    trustLineAr: 'مدرج في دليل دبي مدينة الذهب (شبكة مجموعة دبي للمجوهرات)',
    domain: '', // Fill when live, e.g. "https://shingarjewellers.ae"
  },

  contact: {
    landlineDisplay: '+971 4 265 7578',
    landlineHref: 'tel:+97142657578',
    whatsappDisplay: '+971 50 675 4509',
    whatsappDigits: '971506754509',
    whatsappBaseUrl: 'https://wa.me/971506754509',
    emailPrimary: 'shingarj@eim.ae',
    emailSecondary: 'sjewels_dxb@yahoo.com', // Stored in config only; hidden in UI
  },

  location: {
    addressFull:
      'Al Safiya Building, Ground Floor, Shop 111/4, 97 30B Street, Hor Al Anz, Deira, Dubai, UAE',
    addressStreet: 'Al Safiya Building, Ground Floor, Shop 111/4, 97 30B Street',
    addressArea: 'Hor Al Anz, Deira, Dubai, UAE',
    kicker: 'HOR AL ANZ · DEIRA · DUBAI',
    kickerAr: 'هور العنز · ديرة · دبي',
    nearestMetroPrimary: 'Abu Hail Metro Station (Green Line), opposite Al Safiya Building',
    nearestMetroPrimaryAr: 'محطة مترو أبو هيل (الخط الأخضر)، مقابل مبنى الصافية',
    nearestMetroSecondary: 'Abu Baker Al Siddique Metro Station is also nearby',
    nearestMetroSecondaryAr: 'محطة مترو أبو بكر الصديق قريبة أيضاً',
    landmarks: [
      'Abu Hail Center',
      'NMC Hospital / NMC Pharmacy',
      'Al Salaf Al Saleh Mosque',
      'Dubai KMCC Office (Dar Al Safiya Building)',
      'Abu Hail Bus Station',
    ],
    landmarksAr: [
      'مركز أبو هيل',
      'مستشفى إن إم سي / صيدلية إن إم سي',
      'مسجد السلف الصالح',
      'مكتب دبي KMCC (مبنى دار الصافية)',
      'محطة حافلات أبو هيل',
    ],
    googleMapsPinUrl: '', // Paste Google Maps embed iframe URL here when verified
  },

  hours: {
    timezone: 'Asia/Dubai',
    summarySatThu: 'Saturday – Thursday: 10:00 AM – 11:00 PM',
    summarySatThuAr: 'السبت – الخميس: 10:00 صباحاً – 11:00 مساءً',
    summaryFri: 'Friday: 3:00 PM – 11:00 PM',
    summaryFriAr: 'الجمعة: 3:00 عصراً – 11:00 مساءً',
    footnote: 'Hours may vary during Ramadan and Eid. Please confirm on WhatsApp.',
    footnoteAr: 'قد تختلف ساعات العمل خلال شهر رمضان والعيد. يرجى التأكيد عبر واتساب.',
    schedule: [
      {
        dayIndex: 6,
        dayName: 'Saturday',
        dayNameAr: 'السبت',
        openHour: 10,
        openMinute: 0,
        closeHour: 23,
        closeMinute: 0,
        display: '10:00 AM – 11:00 PM',
        displayAr: '10:00 ص – 11:00 م',
      },
      {
        dayIndex: 0,
        dayName: 'Sunday',
        dayNameAr: 'الأحد',
        openHour: 10,
        openMinute: 0,
        closeHour: 23,
        closeMinute: 0,
        display: '10:00 AM – 11:00 PM',
        displayAr: '10:00 ص – 11:00 م',
      },
      {
        dayIndex: 1,
        dayName: 'Monday',
        dayNameAr: 'الإثنين',
        openHour: 10,
        openMinute: 0,
        closeHour: 23,
        closeMinute: 0,
        display: '10:00 AM – 11:00 PM',
        displayAr: '10:00 ص – 11:00 م',
      },
      {
        dayIndex: 2,
        dayName: 'Tuesday',
        dayNameAr: 'الثلاثاء',
        openHour: 10,
        openMinute: 0,
        closeHour: 23,
        closeMinute: 0,
        display: '10:00 AM – 11:00 PM',
        displayAr: '10:00 ص – 11:00 م',
      },
      {
        dayIndex: 3,
        dayName: 'Wednesday',
        dayNameAr: 'الأربعاء',
        openHour: 10,
        openMinute: 0,
        closeHour: 23,
        closeMinute: 0,
        display: '10:00 AM – 11:00 PM',
        displayAr: '10:00 ص – 11:00 م',
      },
      {
        dayIndex: 4,
        dayName: 'Thursday',
        dayNameAr: 'الخميس',
        openHour: 10,
        openMinute: 0,
        closeHour: 23,
        closeMinute: 0,
        display: '10:00 AM – 11:00 PM',
        displayAr: '10:00 ص – 11:00 م',
      },
      {
        dayIndex: 5,
        dayName: 'Friday',
        dayNameAr: 'الجمعة',
        openHour: 15,
        openMinute: 0,
        closeHour: 23,
        closeMinute: 0,
        display: '3:00 PM – 11:00 PM',
        displayAr: '3:00 م – 11:00 م',
      },
    ] as DayHours[],
  },

  /**
   * Unconfirmed services and optional metadata.
   * Keep false/empty until verified with the showroom owner.
   */
  services: {
    bridalAndTraditional: true,
    oldGoldExchangeAndRepairs: false, // Hidden until confirmed by owner
    dailyGoldRateEnquiry: true,
    dubaiCityOfGoldListed: true,
  },

  purities: [] as string[], // Hidden while empty

  goldRate: {
    updatedAt: '', // Hidden while empty, e.g. "5 Dec 2026, 10:30 AM GST"
    note: '', // Hidden while empty
  },

  social: {
    instagram: '', // Hidden while empty
    facebook: '', // Hidden while empty
    tiktok: '', // Hidden while empty
  },

  images: {
    emblem: {
      src: '/images/shingar-emblem.jpg',
      alt: 'Shingar Jewellers gold crown and lotus emblem',
      objectPosition: '50% 50%',
    },
    hero: {
      src: '/images/hero-bridal-gold.jpg',
      alt: 'Ornate gold bridal choker and layered ruby-accented necklace displayed on black velvet',
      objectPosition: '58% 36%',
    },
    bridalSpotlight: {
      src: '/images/bridal-spotlight.jpg',
      alt: 'Complete gold bridal necklace set with matching earrings and maang tikka on emerald velvet',
      objectPosition: '42% 48%',
    },
    boutiqueInterior: {
      src: '/images/boutique-interior.jpg',
      alt: 'Warm champagne and emerald velvet consultation lounge inside a gold jewellery boutique',
      objectPosition: '50% 55%',
    },
    goldRateBackdrop: {
      src: '/images/gold-rate-backdrop.jpg',
      alt: 'Luminous champagne gold silk folds with subtle warm lighting',
      objectPosition: '60% 55%',
    },
    ogShare: '/images/og-share.jpg',
  },

  collections: [
    {
      id: 'bridal-sets',
      name: 'Bridal Sets',
      nameAr: 'أطقم الأعراس',
      shortDescription: 'Layered necklaces, chokers and coordinated wedding sets.',
      shortDescriptionAr: 'عقود متعددة الطبقات وشوكر وأطقم زفاف متناسقة.',
      modalDescription:
        'Explore bridal necklaces, rani haars, chokers and matching sets curated for wedding ceremonies and family celebrations at our Hor Al Anz showroom.',
      modalDescriptionAr:
        'استكشفي عقود الأعراس والشوكر والأطقم المتناسقة المختارة لحفلات الزفاف والمناسبات العائلية في صالتنا بهور العنز.',
      categories: ['bridal'],
      image: '/images/collection-bridal-sets.jpg',
      objectPosition: '78% 36%',
      alt: 'Layered gold bridal necklace with ruby accents and pearl drops on black velvet',
      altAr: 'عقد زفاف ذهبي متعدد الطبقات مرصع بالياقوت واللؤلؤ على مخمل أسود',
      motif: 'necklace',
      whatsappCategoryLabel: 'Bridal Sets',
    },
    {
      id: 'bangles-kadas',
      name: 'Bangles & Kadas',
      nameAr: 'الأساور والغوايش',
      shortDescription: 'Carved heirloom kadas and faceted gold bangles.',
      shortDescriptionAr: 'غوايش منقوشة بعناية وأساور ذهبية متعددة الوجوه.',
      modalDescription:
        'From intricately carved bridal kadas to stackable daily-wear and gifting bangles, discover balanced proportions crafted to pair effortlessly with wedding attire.',
      modalDescriptionAr:
        'من الأساور العريضة المنقوشة للعرائس إلى الغوايش اليومية والهدايا، بتصاميم متقنة تتناغم مع إطلالات المناسبات.',
      categories: ['bridal', 'gifting'],
      image: '/images/collection-bangles.jpg',
      objectPosition: '48% 52%',
      alt: 'Carved antique-style gold kadas and diamond-cut bangles on travertine stone',
      altAr: 'أساور وغوايش ذهبية منقوشة ومصقولة على حجر الترافرتين',
      motif: 'bangle',
      whatsappCategoryLabel: 'Bangles & Kadas',
    },
    {
      id: 'jhumkas',
      name: 'Jhumkas',
      nameAr: 'أقراط الجومكا',
      shortDescription: 'Traditional bell-drop earrings with filigree and pearl details.',
      shortDescriptionAr: 'أقراط تقليدية متدلية بزخارف ذهبية وتفاصيل اللؤلؤ.',
      modalDescription:
        'Classic dome jhumkas, chandbalis and festive drop earrings finished with delicate granulation and pearl fringes for bridal and celebratory dressing.',
      modalDescriptionAr:
        'أقراط جومكا تقليدية وأقراط احتفالية متدلية بتفاصيل دقيقة وحبات اللؤلؤ للأعراس والمناسبات.',
      categories: ['bridal'],
      image: '/images/collection-earrings-rings.jpg',
      objectPosition: '28% 55%',
      alt: 'Pair of ornate gold filigree jhumka earrings with pearl drops on dark marble',
      altAr: 'زوج من أقراط الجومكا الذهبية المزخرفة باللؤلؤ على رخام داكن',
      motif: 'jhumka',
      whatsappCategoryLabel: 'Jhumkas',
    },
    {
      id: 'rings',
      name: 'Rings',
      nameAr: 'الخواتم الذهبية',
      shortDescription: 'Filigree cocktail rings and timeless everyday gold bands.',
      shortDescriptionAr: 'خواتم مزخرفة للمناسبات وخواتم ذهبية يومية أنيقة.',
      modalDescription:
        'Statement filigree gold rings alongside comfortable everyday designs, sized and selected in store for engagements, milestones and daily wear.',
      modalDescriptionAr:
        'خواتم ذهبية مزخرفة للمناسبات إلى جانب تصاميم مريحة للارتداء اليومي والخطوبة والهدايا.',
      categories: ['everyday'],
      image: '/images/collection-rings.jpg',
      objectPosition: '48% 58%',
      alt: 'Three ornate filigree gold rings accented with tiny pearls on dark marble',
      altAr: 'ثلاثة خواتم ذهبية مزخرفة بتفاصيل اللؤلؤ على رخام داكن',
      motif: 'ring',
      whatsappCategoryLabel: 'Rings',
    },
    {
      id: 'chains-necklaces',
      name: 'Chains & Necklaces',
      nameAr: 'السلاسل والعقود',
      shortDescription: 'Refined gold chains and pendant necklaces for daily wear.',
      shortDescriptionAr: 'سلاسل ذهبية راقية وعقود بتعليقات للارتداء اليومي.',
      modalDescription:
        'Delicate link chains, medallion pendants and wearable gold necklaces chosen for everyday elegance and effortless layering.',
      modalDescriptionAr:
        'سلاسل ذهبية متقنة وتعليقات رقيقة مختارة للأناقة اليومية والتنسيق البسيط.',
      categories: ['everyday'],
      image: '/images/collection-chains-necklaces.jpg',
      objectPosition: '54% 56%',
      alt: 'Layered gold chains with a filigree medallion pendant draped over travertine stone',
      altAr: 'سلاسل ذهبية متدرجة مع تعليقة دائرية مزخرفة على حجر الترافرتين',
      motif: 'chain',
      whatsappCategoryLabel: 'Chains & Necklaces',
    },
    {
      id: '24k-gold-coins',
      name: '24K Gold Coins',
      nameAr: 'عملات ذهب عيار 24',
      shortDescription: 'Pure 24K gold coins for auspicious gifting and savings.',
      shortDescriptionAr: 'عملات ذهبية خالصة عيار 24 للهدايا المباركة والادخار.',
      modalDescription:
        '24K gold coins ideal for wedding gifting, Eid, newborn blessings and long-term savings. Message us on WhatsApp for today’s rate and available weights.',
      modalDescriptionAr:
        'عملات ذهب عيار 24 مثالية لهدايا الأعراس والعيد والمواليد والادخار. راسلنا عبر واتساب لمعرفة سعر اليوم والأوزان المتوفرة.',
      categories: ['investment', 'gifting'],
      image: '/images/collection-24k-coins-chains.jpg',
      objectPosition: '50% 50%',
      alt: 'Embossed 24K gold coins arranged beside gold chains on cream suede and walnut',
      altAr: 'عملات ذهب عيار 24 منقوشة بجانب سلاسل ذهبية على شامواه كريمي وخشب جوز',
      motif: 'coin',
      whatsappCategoryLabel: '24K Gold Coins',
    },
  ] as CollectionItem[],
} as const;

export type SiteConfig = typeof SITE_CONFIG;
