import type { Locale } from '@/config/site';

export interface SiteContent {
  seo: {
    title: string;
    description: string;
  };
  skipToContent: string;
  nav: {
    about: string;
    coaching: string;
    transformations: string;
    faq: string;
    cta: string;
    soundOn: string;
    soundOff: string;
    openMenu: string;
    closeMenu: string;
    langSwitchLabel: string;
    langSwitchText: string;
  };
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    subcopy: string;
    coachIdentity: string;
    primaryCta: string;
    secondaryCta: string;
    portraitAlt: string;
    quickFocus: [string, string, string];
  };
  experience: {
    eyebrow: string;
    headline: string;
    intro: string;
    illustrativeNote: string;
    steps: Array<{
      id: 'training' | 'nutrition' | 'checkin' | 'support';
      num: string;
      title: string;
      problem: string;
      solution: string;
      previewTitle: string;
      previewBadge: string;
      previewRows: Array<{ label: string; detail: string; status: string }>;
    }>;
    cta: string;
  };
  transformations: {
    eyebrow: string;
    headline: string;
    intro: string;
    beforeLabel: string;
    afterLabel: string;
    frontView: string;
    backView: string;
    viewOriginal: string;
    closeModal: string;
    sourceNote: string;
    cta: string;
    ctaHeading: string;
  };
  about: {
    eyebrow: string;
    headline: string;
    lead: string;
    paragraphs: string[];
    facts: Array<{ value: string; label: string }>;
    primaryPhotoAlt: string;
    secondaryPhotoAlt: string;
    cta: string;
  };
  process: {
    eyebrow: string;
    headline: string;
    steps: Array<{ num: string; title: string; description: string }>;
    cta: string;
  };
  statement: {
    eyebrow: string;
    headline: string;
    subcopy: string;
    bgAlt: string;
  };
  faq: {
    eyebrow: string;
    headline: string;
    items: Array<{ q: string; a: string }>;
    bottomNote: string;
    bottomCta: string;
  };
  finalCta: {
    eyebrow: string;
    headline: string;
    subcopy: string;
    cta: string;
    phoneHint: string;
  };
  footer: {
    sublabel: string;
    rights: string;
    navigationTitle: string;
    contactTitle: string;
    directWhatsapp: string;
    instagramLabel: string;
    tagline: string;
  };
  mobileBar: {
    label: string;
    cta: string;
  };
}

export const CONTENT: Record<Locale, SiteContent> = {
  en: {
    seo: {
      title: 'Coach Ahmed Yasser | Personalized Online Fitness Coaching',
      description:
        'Personalized online fitness coaching by Coach Ahmed Yasser. Custom training programs, tailored nutrition plans, ongoing progress monitoring, and direct WhatsApp coaching.',
    },
    skipToContent: 'Skip to main content',
    nav: {
      about: 'About',
      coaching: 'Online Coaching',
      transformations: 'Transformations',
      faq: 'FAQ',
      cta: 'Start Coaching',
      soundOn: 'Mute ambient sound',
      soundOff: 'Enable ambient sound',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      langSwitchLabel: 'Switch language to Arabic',
      langSwitchText: 'عربي',
    },
    hero: {
      eyebrow: 'PERSONALIZED ONLINE COACHING',
      headlineLine1: 'Stop Guessing.',
      headlineLine2: 'Start Progressing.',
      subcopy:
        'Your training. Your nutrition. Your progress. One personalized coaching experience built around you.',
      coachIdentity: 'Coach Ahmed Yasser · 4 years of coaching experience',
      primaryCta: 'Start Your Coaching Journey',
      secondaryCta: 'See Real Results',
      portraitAlt:
        'Coach Ahmed Yasser in a fitted red athletic jersey, confident international sports campaign portrait',
      quickFocus: ['Custom Training Plan', 'Tailored Nutrition', 'Ongoing Accountability'],
    },
    experience: {
      eyebrow: 'BUILT AROUND YOU',
      headline: 'REAL COACHING. NOT A GENERIC PDF.',
      intro:
        'Most people stall because they train without a clear plan, guess their food, and have no one checking their progress. Online coaching with Ahmed fixes all three.',
      illustrativeNote:
        'Illustrative coaching workflow preview — delivered remotely via tailored plans, direct WhatsApp communication, and coaching calls (no separate proprietary app).',
      steps: [
        {
          id: 'training',
          num: '01',
          title: 'Personalized Training Programming',
          problem: 'Training without a clear structure leads to wasted sessions and plateaus.',
          solution:
            'Every workout is built around your experience, recovery, available gym or home equipment, and weekly schedule.',
          previewTitle: 'Weekly Training Structure',
          previewBadge: 'Training Plan Preview',
          previewRows: [
            { label: 'Split & Volume', detail: 'Matched to your recovery & days/week', status: 'Tailored' },
            { label: 'Exercise Selection', detail: 'Built for your body & equipment', status: 'Form Guided' },
            { label: 'Weekly Progression', detail: 'Clear performance focus every session', status: 'Tracked' },
          ],
        },
        {
          id: 'nutrition',
          num: '02',
          title: 'Practical Nutrition Planning',
          problem: 'Extreme crash diets fail the moment real life gets busy.',
          solution:
            'Your nutrition fits foods you actually enjoy, your work schedule, and your goal — sustainable week after week.',
          previewTitle: 'Flexible Nutrition Framework',
          previewBadge: 'Nutrition Preview',
          previewRows: [
            { label: 'Daily Targets', detail: 'Calorie & macro structure aligned to your goal', status: 'Calibrated' },
            { label: 'Meal Swaps', detail: 'Practical options for work and family meals', status: 'Flexible' },
            { label: 'Recovery Habits', detail: 'Hydration, sleep & daily routine alignment', status: 'Supported' },
          ],
        },
        {
          id: 'checkin',
          num: '03',
          title: 'Progress Monitoring & Adjustments',
          problem: 'Copy-paste plans stop working the moment your body adapts.',
          solution:
            'Through regular check-ins and ongoing monitoring, your training and nutrition evolve before you ever hit a wall.',
          previewTitle: 'Check-In & Adjustment Loop',
          previewBadge: 'Progress Review',
          previewRows: [
            { label: 'Visual & Lift Review', detail: 'Photos, workout logs, and energy reviewed', status: 'Ongoing' },
            { label: 'Plateau Prevention', detail: 'Training & calorie tweaks made on time', status: 'Adaptive' },
            { label: 'Clear Next Step', detail: 'You always know what changes and why', status: 'Transparent' },
          ],
        },
        {
          id: 'support',
          num: '04',
          title: 'Direct WhatsApp & Coaching Calls',
          problem: 'Lack of accountability makes consistency fragile when motivation dips.',
          solution:
            'Message Coach Ahmed directly on WhatsApp and hop on coaching calls whenever deeper guidance or clarity is needed.',
          previewTitle: 'Direct Coach Access',
          previewBadge: 'WhatsApp & Calls',
          previewRows: [
            { label: 'Direct WhatsApp', detail: 'Questions, form notes & daily guidance', status: '1-on-1' },
            { label: 'Coaching Calls', detail: 'Real conversations for strategy & focus', status: 'Included' },
            { label: 'Accountability', detail: 'A real coach following your progress', status: 'Consistent' },
          ],
        },
      ],
      cta: 'Start Your Coaching Journey',
    },
    transformations: {
      eyebrow: 'REAL CLIENT RESULTS',
      headline: 'RESULTS BUILT ON STRUCTURE.',
      intro:
        'Genuine before-and-after results from Coach Ahmed Yasser’s supplied client archive — shown side by side without alteration.',
      beforeLabel: 'BEFORE',
      afterLabel: 'AFTER',
      frontView: 'Front View',
      backView: 'Back View',
      viewOriginal: 'View Full Original',
      closeModal: 'Close preview',
      sourceNote:
        'Only figures and timelines explicitly shown on the original supplied images are displayed. No results are exaggerated or altered.',
      ctaHeading: 'Ready to build your own transformation?',
      cta: 'Start Your Journey on WhatsApp',
    },
    about: {
      eyebrow: 'MEET YOUR COACH',
      headline: 'FOUR YEARS OF HANDS-ON COACHING.',
      lead: 'I’m Ahmed Yasser — an online fitness coach focused on clear structure, sustainable habits, and real personal attention.',
      paragraphs: [
        'Over four years in fitness and coaching, one pattern has never changed: lasting results don’t come from random workouts or copied diets. They come from a plan built around your actual life, backed by honest feedback.',
        'Whether you’re starting from scratch or pushing past a plateau, you work directly with me. We align your training, nutrition, and accountability so every week moves you forward.',
      ],
      facts: [
        { value: '4 YRS', label: 'Coaching Experience' },
        { value: '1-ON-1', label: 'Direct Personal Guidance' },
        { value: 'REMOTE', label: 'Coach From Anywhere' },
      ],
      primaryPhotoAlt: 'Portrait of Coach Ahmed Yasser in the gym showing athletic conditioning',
      secondaryPhotoAlt: 'Monochrome back pose of Coach Ahmed Yasser',
      cta: 'Message Ahmed on WhatsApp',
    },
    process: {
      eyebrow: 'HOW IT WORKS',
      headline: 'FOUR STEPS FROM DAY ONE TO REAL PROGRESS.',
      steps: [
        {
          num: '01',
          title: 'Connect',
          description:
            'Send a direct message on WhatsApp to start the conversation with Coach Ahmed.',
        },
        {
          num: '02',
          title: 'Assess',
          description:
            'Share your goals, training history, schedule, and lifestyle so your plan starts from reality.',
        },
        {
          num: '03',
          title: 'Personalize',
          description:
            'Receive your customized training program and flexible nutrition strategy built around you.',
        },
        {
          num: '04',
          title: 'Progress',
          description:
            'Execute with ongoing monitoring, check-ins, direct WhatsApp support, and smart adjustments.',
        },
      ],
      cta: 'Start Step 01 on WhatsApp',
    },
    statement: {
      eyebrow: 'MINDSET & CONSISTENCY',
      headline: 'REAL COACHING. REAL PROGRESS.',
      subcopy:
        'When the plan fits your life and your coach actually watches your progress, consistency stops being a struggle.',
      bgAlt: 'Coach Ahmed Yasser standing against a dark brick gym wall under subtle cobalt lighting',
    },
    faq: {
      eyebrow: 'FREQUENTLY ASKED QUESTIONS',
      headline: 'CLEAR ANSWERS BEFORE YOU START.',
      items: [
        {
          q: 'How does online coaching work?',
          a: 'Once you message Ahmed on WhatsApp, you discuss your goals, lifestyle, and experience level. You then receive a personalized training and nutrition plan, followed by ongoing monitoring, check-ins, adjustments, and direct communication.',
        },
        {
          q: 'Can beginners join?',
          a: 'Yes. Everything is built around your starting point. If you are new to training or nutrition, your plan focuses on proper technique, manageable habits, and steady progression.',
        },
        {
          q: 'How are training and nutrition personalized?',
          a: 'Every plan is built around your goals, training experience, available gym or home equipment, daily schedule, and food preferences — never copied from a template.',
        },
        {
          q: 'How is progress monitored?',
          a: 'Your physique, workout performance, and habits are reviewed through regular check-ins so your training and nutrition can be adjusted whenever your body adapts.',
        },
        {
          q: 'How does communication work?',
          a: 'You communicate directly with Coach Ahmed via WhatsApp, supported by coaching calls whenever deeper clarity or planning helps.',
        },
        {
          q: 'How do I get started?',
          a: 'Tap any WhatsApp button on this page to message Ahmed directly and start.',
        },
        {
          q: 'How much does coaching cost?',
          a: 'Coaching details and pricing are shared directly on WhatsApp after discussing your goals and needs.',
        },
      ],
      bottomNote: 'Have another question before starting?',
      bottomCta: 'Message Ahmed on WhatsApp',
    },
    finalCta: {
      eyebrow: 'YOUR TRANSFORMATION STARTS HERE',
      headline: 'READY TO TRAIN WITH A REAL PLAN?',
      subcopy:
        'Personalized training, practical nutrition, and direct ongoing support — starting with one simple WhatsApp message.',
      cta: 'Start Your Coaching Journey',
      phoneHint: 'Direct WhatsApp',
    },
    footer: {
      sublabel: 'COACH',
      tagline: 'Personalized online fitness coaching built on structure, consistency, and direct guidance.',
      navigationTitle: 'Navigation',
      contactTitle: 'Direct Contact',
      directWhatsapp: 'WhatsApp',
      instagramLabel: 'Instagram',
      rights: 'Coach Ahmed Yasser. All rights reserved.',
    },
    mobileBar: {
      label: 'Online Coaching',
      cta: 'Start on WhatsApp',
    },
  },
  ar: {
    seo: {
      title: 'كوتش أحمد ياسر | أونلاين كوتشينج وتمرين وتغذية',
      description:
        'أونلاين كوتشينج مخصص بالكامل مع كوتش أحمد ياسر. برنامج تمرين وتغذية معمول ليك، متابعة مستمرة، وتواصل مباشر على واتساب.',
    },
    skipToContent: 'تخطي إلى المحتوى الرئيسي',
    nav: {
      about: 'عن الكوتش',
      coaching: 'الأونلاين كوتشينج',
      transformations: 'نتائج المتدربين',
      faq: 'الأسئلة الشائعة',
      cta: 'ابدأ معايا',
      soundOn: 'كتم الصوت المحيطي',
      soundOff: 'تشغيل الصوت المحيطي',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      langSwitchLabel: 'Switch language to English',
      langSwitchText: 'EN',
    },
    hero: {
      eyebrow: 'أونلاين كوتشينج مخصص ليك',
      headlineLine1: 'بطل تتمرن عشوائي.',
      headlineLine2: 'وابدأ تشوف فرق.',
      subcopy:
        'تمرين وتغذية ومتابعة مستمرة، بخطة معمولة مخصوص ليك ولهدفك.',
      coachIdentity: 'كوتش أحمد ياسر · ٤ سنوات خبرة في التدريب',
      primaryCta: 'ابدأ معايا',
      secondaryCta: 'شوف نتائج المتدربين',
      portraitAlt: 'كوتش أحمد ياسر بقميص رياضي أحمر في بورتريه تدريبي احترافي',
      quickFocus: ['خطة تمرين مخصصة', 'تغذية على مقاس يومك', 'متابعة وتوجيه مستمر'],
    },
    experience: {
      eyebrow: 'خطة معمولة ليك إنت',
      headline: 'مش مجرد جدول تمرين ونظام أكل.',
      intro:
        'معظم الناس بتقف في مكانها لأنها بتتمرن من غير خطة واضحة، وبتخمن أكلها، ومفيش حد بيتابع تطورها. الأونلاين كوتشينج مع أحمد بيحل التلاتة.',
      illustrativeNote:
        'نموذج توضيحي لنظام الشغل — الخدمة بتتم عن بُعد عبر خطط مخصصة وتواصل مباشر على واتساب ومكالمات توجيه (بدون تطبيق منفصل).',
      steps: [
        {
          id: 'training',
          num: '٠١',
          title: 'برنامج تمرين على مقاس يومك',
          problem: 'التمرين العشوائي بيضيع وقتك ومجهودك من غير نتيجة واضحة.',
          solution:
            'كل تمرينة متفصلة على مستواك، وقتك، استشفائك، والأجهزة المتاحة سواء في الجيم أو البيت.',
          previewTitle: 'هيكل التمرين الأسبوعي',
          previewBadge: 'نموذج التمرين',
          previewRows: [
            { label: 'التقسيم والحجم', detail: 'مناسب لأيامك وقدرتك على الاستشفاء', status: 'مخصص' },
            { label: 'اختيار التمارين', detail: 'متفصل على طبيعة جسمك وأجهزتك', status: 'توجيه أداء' },
            { label: 'التدرج الأسبوعي', detail: 'أهداف واضحة في كل تمرينة عشان تتقدم', status: 'متابع' },
          ],
        },
        {
          id: 'nutrition',
          num: '٠٢',
          title: 'تغذية واقعية تقدر تكمل عليها',
          problem: 'الدايت القاسي بيفشل أول ما يومك أو شغلك يتزحم.',
          solution:
            'خطة أكل مبنية على الأكل اللي بتحبه، مواعيد شغلك، وهدفك — عشان تقدر تكمل من غير حرمان.',
          previewTitle: 'نظام التغذية المرن',
          previewBadge: 'نموذج التغذية',
          previewRows: [
            { label: 'السعرات والماكروز', detail: 'محسوبة بدقة على هدفك بدون تعقيد', status: 'متوازن' },
            { label: 'بدائل وجبات عملية', detail: 'اختيارات تناسب الشغل وأكل البيت', status: 'مرن' },
            { label: 'عادات الاستشفاء', detail: 'تنظيم المياه والنوم والطاقة اليومية', status: 'مدعوم' },
          ],
        },
        {
          id: 'checkin',
          num: '٠٣',
          title: 'مراجعات وتعديلات مستمرة',
          problem: 'الجداول المنسوخة بتوقف نتيجتها أول ما جسمك يتأقلم.',
          solution:
            'من خلال المتابعة الدورية، خطتك في التمرين والأكل بتتعدل أول بأول قبل ما تدخل في ثبات.',
          previewTitle: 'دورة المتابعة والتعديل',
          previewBadge: 'تقييم التقدم',
          previewRows: [
            { label: 'مراجعة الصور والأوزان', detail: 'متابعة التطور في الشكل والأداء', status: 'مستمر' },
            { label: 'كسر الثبات', detail: 'تعديل التمرين أو السعرات في الوقت الصح', status: 'متطور' },
            { label: 'وضوح الخطوة الجاية', detail: 'دايماً عارف إيه اتعدل وليه', status: 'واضح' },
          ],
        },
        {
          id: 'support',
          num: '٠٤',
          title: 'واتساب مباشر ومكالمات كوتشينج',
          problem: 'غياب المتابعة بيخلي الالتزام صعب وقت ما الحماس يقل.',
          solution:
            'بتكلم كوتش أحمد مباشرة على واتساب، وفي مكالمات كوتشينج وقت ما تحتاج توضيح أو دفعة حقيقية.',
          previewTitle: 'تواصل مباشر مع الكوتش',
          previewBadge: 'واتساب ومكالمات',
          previewRows: [
            { label: 'واتساب مباشر', detail: 'ردود على استفساراتك ودعم يومي', status: 'شخصي' },
            { label: 'مكالمات كوتشينج', detail: 'كلام مباشر للتخطيط وتصحيح المسار', status: 'متاح' },
            { label: 'الالتزام الحقيقي', detail: 'كوتش حقيقي متابعك خطوة بخطوة', status: 'ثابت' },
          ],
        },
      ],
      cta: 'ابدأ معايا',
    },
    transformations: {
      eyebrow: 'نتائج حقيقية للمتدربين',
      headline: 'متابعة حقيقية. وفرق تشوفه.',
      intro:
        'نتائج حقيقية قبل وبعد من أرشيف المتدربين مع كوتش أحمد ياسر — معروضة جنباً إلى جنب بوضوح ومن غير أي تعديل.',
      beforeLabel: 'قبل',
      afterLabel: 'بعد',
      frontView: 'أمامي',
      backView: 'من الخلف',
      viewOriginal: 'عرض الصورة الأصلية',
      closeModal: 'إغلاق المعاينة',
      sourceNote:
        'الأرقام والمدد المذكورة هنا هي فقط المكتوبة على الصور الأصلية المرفقة من الكوتش بدون أي مبالغة.',
      ctaHeading: 'جاهز تبدأ تغييرك وتوصل لنتيجتك؟',
      cta: 'ابدأ رحلتك على واتساب',
    },
    about: {
      eyebrow: 'تعرف على الكوتش',
      headline: '٤ سنوات خبرة عملية في التدريب.',
      lead: 'أنا أحمد ياسر — أونلاين فتنس كوتش بركز على النظام الواضح، العادات اللي تعيش معاك، والمتابعة الشخصية الحقيقية.',
      paragraphs: [
        'خلال الأربع سنين اللي فاتوا في التدريب، شوفت إن النتيجة اللي بتكمل مش بتيجي من تمرين عشوائي ولا دايت قاسي. بتيجي من خطة متفصلة على حياتك، ومعاها حد فاهم بيتابعك ويعدل معاك.',
        'سواء لسه بتبدأ أو عندك خبرة وعايز تكسر ثباتك، بتشتغل معايا مباشرة. بنظبط التمرين والأكل والالتزام عشان كل أسبوع يقربك من هدفك.',
      ],
      facts: [
        { value: '٤ سنوات', label: 'خبرة في التدريب' },
        { value: '1-ON-1', label: 'متابعة شخصية مباشرة' },
        { value: 'أونلاين', label: 'من أي مكان' },
      ],
      primaryPhotoAlt: 'صورة لكوتش أحمد ياسر داخل الجيم',
      secondaryPhotoAlt: 'صورة خلفية بالأبيض والأسود لكوتش أحمد ياسر',
      cta: 'ابعت لأحمد على واتساب',
    },
    process: {
      eyebrow: 'إزاي بنبدأ؟',
      headline: '٤ خطوات واضحة من أول رسالة لحد النتيجة.',
      steps: [
        {
          num: '01',
          title: 'تواصل',
          description: 'ابعت رسالة مباشرة على واتساب وابدأ الكلام مع كوتش أحمد.',
        },
        {
          num: '02',
          title: 'تقييم',
          description: 'بنناقش هدفك، مستواك، مواعيد يومك، وأسلوب حياتك عشان نبدأ من الواقع.',
        },
        {
          num: '03',
          title: 'تخصيص',
          description: 'بتستلم برنامج تمرين وتغذية مصمم مخصوص ليك ولأدواتك.',
        },
        {
          num: '04',
          title: 'تطور',
          description: 'بتمشي على الخطة مع متابعة مستمرة، واتساب مباشر، وتعديلات أول بأول.',
        },
      ],
      cta: 'ابدأ الخطوة الأولى على واتساب',
    },
    statement: {
      eyebrow: 'العقلية والاستمرارية',
      headline: 'هنا بداية تغييرك.',
      subcopy: 'لما الخطة تناسب حياتك والكوتش متابعك بجد، الاستمرارية بتبقى أسهل بكتير.',
      bgAlt: 'كوتش أحمد ياسر أمام جدار الجيم الداكن بإضاءة زرقاء خفيفة',
    },
    faq: {
      eyebrow: 'الأسئلة الشائعة',
      headline: 'إجابات واضحة قبل ما تبدأ.',
      items: [
        {
          q: 'الأونلاين كوتشينج بيتم إزاي؟',
          a: 'أول ما تبعت لأحمد على واتساب بتناقشوا هدفك ويومك ومستواك. بعدها بتستلم خطة تمرين وتغذية مخصصة ليك، ومعاها متابعة مستمرة وتعديلات وتواصل مباشر.',
        },
        {
          q: 'هل المبتدئين يقدروا يشتركوا؟',
          a: 'أكيد. كل حاجة بتتفصل على نقطة بدايتك، سواء في تعلم الأداء الصح أو بناء عادات أكل وتمرين ثابتة خطوة بخطوة.',
        },
        {
          q: 'التمرين والأكل بيتخصصوا إزاي؟',
          a: 'كل خطة بتتبني على هدفك، خبرتك، الأجهزة المتاحة عندك، جدول يومك، والأكلات اللي بتفضلها — مش قالب جاهز.',
        },
        {
          q: 'المتابعة بتتم إزاي؟',
          a: 'مستواك بيتابع من خلال المراجعات الدورية وتطورك في التمرين، عشان الخطة تتعدل أول ما جسمك يتغير.',
        },
        {
          q: 'التواصل مع الكوتش بيكون إزاي؟',
          a: 'بتتواصل مباشرة مع كوتش أحمد على واتساب، ومعاها مكالمات كوتشينج وقت الحاجة.',
        },
        {
          q: 'إزاي أبدأ؟',
          a: 'اضغط على أي زر واتساب في الموقع وابعت لأحمد رسالة مباشرة.',
        },
        {
          q: 'الأسعار إيه؟',
          a: 'تفاصيل الاشتراك والأسعار بتتوضح مباشرة على واتساب بعد ما نفهم هدفك.',
        },
      ],
      bottomNote: 'عندك سؤال تاني قبل ما تبدأ؟',
      bottomCta: 'ابعت لأحمد على واتساب',
    },
    finalCta: {
      eyebrow: 'هنا بداية تغييرك',
      headline: 'جاهز تتمرن بخطة حقيقية؟',
      subcopy: 'تمرين مخصص، تغذية عملية، ومتابعة مباشرة — والبداية رسالة واحدة على واتساب.',
      cta: 'ابدأ معايا',
      phoneHint: 'واتساب مباشر',
    },
    footer: {
      sublabel: 'COACH',
      tagline: 'أونلاين فتنس كوتشينج مخصص مبني على النظام، الاستمرارية، والتوجيه المباشر.',
      navigationTitle: 'التنقل',
      contactTitle: 'التواصل المباشر',
      directWhatsapp: 'واتساب',
      instagramLabel: 'إنستجرام',
      rights: 'كوتش أحمد ياسر. جميع الحقوق محفوظة.',
    },
    mobileBar: {
      label: 'أونلاين كوتشينج',
      cta: 'ابدأ على واتساب',
    },
  },
};
