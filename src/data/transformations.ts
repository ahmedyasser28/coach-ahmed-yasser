import type { Locale } from '@/config/site';

export interface TransformationItem {
  id: string;
  /** Front or primary split before/after pair */
  beforeImg: string;
  afterImg: string;
  /** Full original supplied image for modal inspection */
  fullImg: string;
  /** Optional back pose pair extracted from quad collages */
  backBeforeImg?: string;
  backAfterImg?: string;
  /**
   * Labels strictly reflecting information already printed on Coach Ahmed's
   * supplied transformation images — never fabricated numbers or timelines.
   */
  meta: Record<
    Locale,
    {
      title: string;
      caption: string;
      sourceBadge?: string;
    }
  >;
}

export const TRANSFORMATIONS: TransformationItem[] = [
  {
    id: 'recomp-clean',
    beforeImg: '/images/transformations/tr-recomp-before.webp',
    afterImg: '/images/transformations/tr-recomp-after.webp',
    backBeforeImg: '/images/transformations/tr-recomp-back-before.webp',
    backAfterImg: '/images/transformations/tr-recomp-back-after.webp',
    fullImg: '/images/transformations/tr-recomp-full.webp',
    meta: {
      en: {
        title: 'Body Recomposition',
        caption: 'Front and back conditioning progress built through structured training and nutrition.',
      },
      ar: {
        title: 'تحسين التكوين الجسماني',
        caption: 'تطور واضح من الأمام والخلف بفضل برنامج تدريب وتغذية منظم ومتابعة مستمرة.',
      },
    },
  },
  {
    id: '150-to-135',
    beforeImg: '/images/transformations/tr-150-135-before.webp',
    afterImg: '/images/transformations/tr-150-135-after.webp',
    fullImg: '/images/transformations/tr-150-135-full.webp',
    meta: {
      en: {
        title: 'Weight Loss Journey',
        caption: 'As noted on the original client result image: 150 kg to 135 kg in 60 days.',
        sourceBadge: '150 KG → 135 KG · 60 DAYS',
      },
      ar: {
        title: 'رحلة خسارة وزن',
        caption: 'كما هو موضح بالصورة الأصلية: من 150 كجم إلى 135 كجم خلال 60 يوم.',
        sourceBadge: '150 كجم ← 135 كجم · 60 يوم',
      },
    },
  },
  {
    id: '90-to-78',
    beforeImg: '/images/transformations/tr-90-78-before.webp',
    afterImg: '/images/transformations/tr-90-78-after.webp',
    fullImg: '/images/transformations/tr-90-78-full.webp',
    meta: {
      en: {
        title: 'Fat Loss & Leaner Shape',
        caption: 'As noted on the original client result image: 90 kg to 78 kg in 50 days.',
        sourceBadge: '90 KG → 78 KG · 50 DAYS',
      },
      ar: {
        title: 'تنشيف وتحسين القوام',
        caption: 'كما هو موضح بالصورة الأصلية: من 90 كجم إلى 78 كجم خلال 50 يوم.',
        sourceBadge: '90 كجم ← 78 كجم · 50 يوم',
      },
    },
  },
  {
    id: '40-days-back-front',
    beforeImg: '/images/transformations/tr-40days-back-before.webp',
    afterImg: '/images/transformations/tr-40days-back-after.webp',
    fullImg: '/images/transformations/tr-40days-full.webp',
    meta: {
      en: {
        title: 'Upper Body Conditioning',
        caption: 'Front and back comparison. Original supplied image notes: 40 days.',
        sourceBadge: '40 DAYS',
      },
      ar: {
        title: 'تطور الجزء العلوي والظهر',
        caption: 'مقارنة أمامية وخلفية. الصورة الأصلية توضح المدة: 40 يوم.',
        sourceBadge: '40 يوم',
      },
    },
  },
  {
    id: '3-months',
    beforeImg: '/images/transformations/tr-3months-before.webp',
    afterImg: '/images/transformations/tr-3months-after.webp',
    fullImg: '/images/transformations/tr-3months-full.webp',
    meta: {
      en: {
        title: 'Lean Muscle & Structure',
        caption: 'Original supplied image notes: 3 months. Panels arranged Before → After for clear comparison.',
        sourceBadge: '3 MONTHS',
      },
      ar: {
        title: 'بناء عضلي وشكل رياضي',
        caption: 'الصورة الأصلية توضح المدة: 3 شهور. تم ترتيب المقارنة قبل ← بعد لسهولة المتابعة.',
        sourceBadge: '3 شهور',
      },
    },
  },
  {
    id: 'suit-lean',
    beforeImg: '/images/transformations/tr-suit-before.webp',
    afterImg: '/images/transformations/tr-suit-after.webp',
    fullImg: '/images/transformations/tr-suit-full.webp',
    meta: {
      en: {
        title: 'Overall Transformation',
        caption: 'Before and after visual progress from Coach Ahmed Yasser client archives.',
      },
      ar: {
        title: 'تطور شامل في الشكل',
        caption: 'مقارنة حقيقية قبل وبعد من نتائج المتدربين مع كوتش أحمد ياسر.',
      },
    },
  },
  {
    id: '1-month-a',
    beforeImg: '/images/transformations/tr-1month-a-before.webp',
    afterImg: '/images/transformations/tr-1month-a-after.webp',
    fullImg: '/images/transformations/tr-1month-a-full.webp',
    meta: {
      en: {
        title: 'Early Momentum',
        caption: 'Original supplied image notes: 1 month.',
        sourceBadge: '1 MONTH',
      },
      ar: {
        title: 'بداية قوية والتزام',
        caption: 'الصورة الأصلية توضح المدة: شهر واحد.',
        sourceBadge: 'شهر واحد',
      },
    },
  },
  {
    id: '1-month-b',
    beforeImg: '/images/transformations/tr-1month-b-before.webp',
    afterImg: '/images/transformations/tr-1month-b-after.webp',
    fullImg: '/images/transformations/tr-1month-b-full.webp',
    meta: {
      en: {
        title: 'Foundation Phase',
        caption: 'Original supplied image notes: 1 month.',
        sourceBadge: '1 MONTH',
      },
      ar: {
        title: 'مرحلة التأسيس',
        caption: 'الصورة الأصلية توضح المدة: شهر واحد.',
        sourceBadge: 'شهر واحد',
      },
    },
  },
];
