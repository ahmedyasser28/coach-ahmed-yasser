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
    tabs: {
      training: {
        label: string;
        title: string;
        description: string;
        rows: Array<{ label: string; detail: string; note: string }>;
      };
      nutrition: {
        label: string;
        title: string;
        description: string;
        rows: Array<{ label: string; detail: string; note: string }>;
      };
      checkin: {
        label: string;
        title: string;
        description: string;
        messages: Array<{ role: 'coach' | 'process'; label: string; text: string }>;
      };
    };
    pillarsTitle: string;
    pillars: Array<{ num: string; title: string; detail: string }>;
    cta: string;
  };
  transformations: {
    eyebrow: string;
    headline: string;
    intro: string;
    beforeLabel: string;
    afterLabel: string;
    dragHint: string;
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
      portraitAlt: 'Coach Ahmed Yasser in a fitted olive athletic shirt, confident online coaching portrait',
      quickFocus: ['Custom Training Plan', 'Tailored Nutrition', 'Ongoing Accountability'],
    },
    experience: {
      eyebrow: 'THE ONLINE COACHING EXPERIENCE',
      headline: 'REAL COACHING. NOT A GENERIC PDF.',
      intro:
        'Online coaching with Ahmed is an ongoing relationship built around you. Every plan adapts as your strength, schedule, and body change — with direct human guidance rather than templates.',
      illustrativeNote:
        'Illustrative coaching workflow preview — delivered remotely through structured plans and direct WhatsApp communication (no separate app required).',
      tabs: {
        training: {
          label: 'Training Structure',
          title: 'Personalized Training Programming',
          description:
            'Built around your training experience, available equipment, gym or home setup, and weekly schedule.',
          rows: [
            {
              label: 'Split & Volume',
              detail: 'Structured around your recovery and goals',
              note: 'Adapted over time',
            },
            {
              label: 'Exercise Selection',
              detail: 'Matched to your body mechanics & equipment',
              note: 'With technique guidance',
            },
            {
              label: 'Progression Targets',
              detail: 'Clear focus so every session has purpose',
              note: 'Tracked continuously',
            },
          ],
        },
        nutrition: {
          label: 'Nutrition Framework',
          title: 'Individualized Nutrition Strategy',
          description:
            'Practical, sustainable eating built around foods you actually enjoy, your daily routine, and your goal.',
          rows: [
            {
              label: 'Daily Structure',
              detail: 'Calorie & macro approach tailored to you',
              note: 'No extreme crash diets',
            },
            {
              label: 'Meal Flexibility',
              detail: 'Practical options that fit work and family life',
              note: 'Updated as you progress',
            },
            {
              label: 'Consistency Habits',
              detail: 'Hydration, sleep, and lifestyle alignment',
              note: 'Supported directly',
            },
          ],
        },
        checkin: {
          label: 'Check-ins & Support',
          title: 'Ongoing Communication & Adjustments',
          description:
            'You are never left guessing after week one. Progress is reviewed and adjusted directly with Coach Ahmed.',
          messages: [
            {
              role: 'process',
              label: 'Progress Review',
              text: 'Share photos, performance notes, energy levels, and any schedule changes directly with Ahmed.',
            },
            {
              role: 'coach',
              label: 'Coach Feedback',
              text: 'Receive direct feedback, form notes, and clear adjustments to keep moving forward without plateaus.',
            },
            {
              role: 'process',
              label: 'Direct Access',
              text: 'Stay connected through WhatsApp communication and coaching calls whenever guidance is needed.',
            },
          ],
        },
      },
      pillarsTitle: 'Everything included in your remote coaching experience',
      pillars: [
        {
          num: '01',
          title: 'Personalized Training Programs',
          detail: 'Structured workouts designed specifically for your level, goals, and equipment.',
        },
        {
          num: '02',
          title: 'Individualized Nutrition Plans',
          detail: 'Practical nutrition built around your preferences and routine — not rigid starvation rules.',
        },
        {
          num: '03',
          title: 'Ongoing Progress Monitoring',
          detail: 'Your physique, strength, and habits are monitored continuously so nothing is left to chance.',
        },
        {
          num: '04',
          title: 'Regular Check-ins',
          detail: 'Structured reviews keep momentum high and uncover what needs attention early.',
        },
        {
          num: '05',
          title: 'Training & Nutrition Adjustments',
          detail: 'As your body adapts, your program evolves so progress stays consistent.',
        },
        {
          num: '06',
          title: 'Direct WhatsApp Communication',
          detail: 'Message Ahmed directly for questions, clarification, and practical day-to-day support.',
        },
        {
          num: '07',
          title: 'Coaching Calls',
          detail: 'Direct conversations when deeper clarity, planning, or mindset resets matter most.',
        },
        {
          num: '08',
          title: 'Accountability & Ongoing Guidance',
          detail: 'Steady structure and honest feedback that help you stay consistent long term.',
        },
      ],
      cta: 'Ask About Coaching on WhatsApp',
    },
    transformations: {
      eyebrow: 'REAL CLIENT RESULTS',
      headline: 'TRANSFORMATIONS BUILT THROUGH CONSISTENCY.',
      intro:
        'Genuine before-and-after results from Coach Ahmed Yasser’s supplied client archive. Drag the slider to compare progress directly.',
      beforeLabel: 'BEFORE',
      afterLabel: 'AFTER',
      dragHint: 'Drag or use arrow keys to compare',
      frontView: 'Front / Primary',
      backView: 'Back View',
      viewOriginal: 'Expand Full Image',
      closeModal: 'Close preview',
      sourceNote:
        'Only figures and timelines explicitly shown on the original supplied images are displayed. No results are exaggerated or altered.',
      ctaHeading: 'Ready to start your own progress?',
      cta: 'Start Your Journey on WhatsApp',
    },
    about: {
      eyebrow: 'MEET YOUR COACH',
      headline: 'FOUR YEARS OF HANDS-ON COACHING.',
      lead: 'I’m Ahmed Yasser — an online fitness coach focused on clear structure, sustainable habits, and real personal attention.',
      paragraphs: [
        'Over the past four years in fitness and coaching, I’ve seen one truth repeat again and again: lasting results rarely come from extreme routines or copied programs. They come from a plan built for your actual life, backed by consistent feedback.',
        'Whether you are stepping into the gym for the first time or looking to break past a plateau, you work directly with me. We align your training, nutrition, and daily consistency so you always know what to do next and why.',
      ],
      facts: [
        { value: '4 YRS', label: 'Experience in Fitness & Coaching' },
        { value: '1-ON-1', label: 'Direct Remote Guidance' },
        { value: 'GLOBAL', label: 'Coach With Ahmed From Anywhere' },
      ],
      primaryPhotoAlt: 'Portrait of Coach Ahmed Yasser in the gym showing athletic conditioning',
      secondaryPhotoAlt: 'Monochrome back pose of Coach Ahmed Yasser',
      cta: 'Talk Directly With Ahmed',
    },
    process: {
      eyebrow: 'HOW IT WORKS',
      headline: 'FOUR CLEAR STEPS TO GET STARTED.',
      steps: [
        {
          num: '01',
          title: 'Connect',
          description:
            'Contact Ahmed directly on WhatsApp and let him know you’re ready to learn more about getting started.',
        },
        {
          num: '02',
          title: 'Assess',
          description:
            'Discuss your goals, current experience, lifestyle, schedule, and individual needs so the plan starts from reality.',
        },
        {
          num: '03',
          title: 'Personalize',
          description:
            'Receive a training and nutrition strategy built specifically around those needs and your environment.',
        },
        {
          num: '04',
          title: 'Progress',
          description:
            'Follow your plan with ongoing monitoring, direct communication, check-ins, and timely adjustments.',
        },
      ],
      cta: 'Start Step 01 on WhatsApp',
    },
    statement: {
      eyebrow: 'MINDSET & DISCIPLINE',
      headline: 'BECOME YOUR OWN STANDARD.',
      subcopy:
        'Controlled effort. Honest structure. Guidance that meets you where you are and moves you forward.',
      bgAlt: 'Coach Ahmed Yasser standing against a dark brick gym wall under subtle cobalt lighting',
    },
    faq: {
      eyebrow: 'FREQUENTLY ASKED QUESTIONS',
      headline: 'EVERYTHING YOU NEED TO KNOW.',
      items: [
        {
          q: 'How does online coaching work?',
          a: 'Once you connect with Ahmed on WhatsApp, you discuss your goals, lifestyle, and current level. From there, you receive a personalized training and nutrition plan tailored to you, followed by ongoing progress monitoring, check-ins, adjustments, and direct communication.',
        },
        {
          q: 'Can beginners join?',
          a: 'Yes. Coaching is personalized to your starting point. If you are new to training or nutrition, your program is structured to build proper technique, confidence, and consistent habits step by step.',
        },
        {
          q: 'How are training and nutrition personalized?',
          a: 'Every plan is built around your goals, training experience, available equipment, daily schedule, and food preferences rather than copying a generic template.',
        },
        {
          q: 'How is progress monitored?',
          a: 'Progress is tracked continuously through regular check-ins, updates on your training performance, and visual progress reviews so adjustments can be made whenever your body adapts.',
        },
        {
          q: 'How does communication work?',
          a: 'You communicate directly with Coach Ahmed through WhatsApp, along with coaching calls when helpful for guidance, planning, and accountability.',
        },
        {
          q: 'How do I get started?',
          a: 'Simply tap any WhatsApp button on this site to send a direct message to Ahmed and begin the conversation.',
        },
        {
          q: 'How much does coaching cost?',
          a: 'Coaching details and pricing are shared directly on WhatsApp after discussing your goals and the level of support you are looking for.',
        },
      ],
      bottomNote: 'Have another question before starting?',
      bottomCta: 'Message Ahmed on WhatsApp',
    },
    finalCta: {
      eyebrow: 'START NOW',
      headline: 'YOUR NEXT LEVEL STARTS HERE.',
      subcopy:
        'Personalized online training, practical nutrition, and direct ongoing support — starting with one simple WhatsApp message.',
      cta: 'Start Coaching on WhatsApp',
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
        'أونلاين كوتشينج مخصص بالكامل مع كوتش أحمد ياسر. خطة تدريب وتغذية على مقاسك، متابعة مستمرة، وتواصل مباشر عبر واتساب من أي مكان.',
    },
    skipToContent: 'تخطي إلى المحتوى الرئيسي',
    nav: {
      about: 'عن الكوتش',
      coaching: 'الأونلاين كوتشينج',
      transformations: 'نتائج المتدربين',
      faq: 'الأسئلة الشائعة',
      cta: 'ابدأ التدريب',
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
      portraitAlt: 'كوتش أحمد ياسر بتيشيرت رياضي زيتي في بورتريه تدريبي احترافي',
      quickFocus: ['خطة تمرين مخصصة', 'تغذية على مقاس يومك', 'متابعة وتوجيه مستمر'],
    },
    experience: {
      eyebrow: 'تجربة الأونلاين كوتشينج',
      headline: 'متابعة حقيقية. مش مجرد ملف جاهز.',
      intro:
        'الأونلاين كوتشينج مع أحمد هو شغل مستمر مبني حواليك أنت. خطتك بتتطور مع تطور قوتك وجدولك وجسمك، وبتتواصل مع الكوتش بشكل مباشر مش مع قوالب مكررة.',
      illustrativeNote:
        'نموذج توضيحي لطريقة العمل — الخدمة تتم عن بُعد من خلال خطط مخصصة وتواصل مباشر عبر واتساب (بدون تطبيق منفصل).',
      tabs: {
        training: {
          label: 'نظام التمرين',
          title: 'برنامج تدريب مخصص ليك',
          description:
            'مصمم حسب مستواك الحالي، الأدوات المتاحة ليك سواء في الجيم أو البيت، وعدد أيامك المناسبة.',
          rows: [
            {
              label: 'التقسيم والحجم التدريبي',
              detail: 'مبني على قدرتك على الاستشفاء وهدفك',
              note: 'يتعدل باستمرار',
            },
            {
              label: 'اختيار التمارين',
              detail: 'مناسب لطبيعة جسمك والأجهزة المتاحة',
              note: 'مع توجيه للأداء الصحيح',
            },
            {
              label: 'التطور في الأداء',
              detail: 'تركيز واضح عشان كل تمرينة يكون ليها قيمة',
              note: 'متابعة مستمرة',
            },
          ],
        },
        nutrition: {
          label: 'نظام التغذية',
          title: 'خطة تغذية مرنة وعملية',
          description:
            'أكل واقعي تقدر تكمل عليه، مبني على الأكلات اللي بتحبها ومناسب لروتين شغلك ويومك.',
          rows: [
            {
              label: 'توزيع يومي واضح',
              detail: 'سعرات وماكروز محسوبة على مقاس هدفك',
              note: 'بدون حرمان أو دايت قاسي',
            },
            {
              label: 'مرونة في الوجبات',
              detail: 'اختيارات عملية تناسب الشغل والبيت',
              note: 'تتحدث مع تقدمك',
            },
            {
              label: 'عادات الاستمرارية',
              detail: 'تنظيم المياه والنوم وروتين اليوم',
              note: 'بدعم ومتابعة مباشرة',
            },
          ],
        },
        checkin: {
          label: 'المتابعة والتواصل',
          title: 'مراجعات وتعديلات أول بأول',
          description:
            'مش بتتساب لوحدك بعد أول أسبوع. مستواك بيتابع وخطتك بتتعدل بشكل مباشر مع كوتش أحمد.',
          messages: [
            {
              role: 'process',
              label: 'مراجعة التقدم',
              text: 'بتشارك صور التقدم، ملاحظات التمرين، مستوي طاقتك، وأي تغيير في جدولك مباشرة مع أحمد.',
            },
            {
              role: 'coach',
              label: 'توجيه الكوتش',
              text: 'بتاخد ملاحظات عملية وتوجيه واضح للأداء مع تعديلات تخليك مكمل في التطور بدون ثبات.',
            },
            {
              role: 'process',
              label: 'تواصل مباشر',
              text: 'تواصل مباشر على واتساب ومكالمات توجيه وقت الحاجة عشان تفضل ماشي في الطريق الصح.',
            },
          ],
        },
      },
      pillarsTitle: 'كل اللي بتحصل عليه داخل الأونلاين كوتشينج',
      pillars: [
        {
          num: '01',
          title: 'برنامج تدريب مخصص',
          detail: 'تمارين مرتبة خصيصاً لمستواك وهدفك والمعدات المتاحة عندك.',
        },
        {
          num: '02',
          title: 'خطة تغذية مناسبة ليك',
          detail: 'نظام عملي يناسب أكلك اليومي وروتينك بدون أنظمة قاسية.',
        },
        {
          num: '03',
          title: 'متابعة مستمرة للتقدم',
          detail: 'شكل جسمك وأدائك في التمرين والتزامك تحت المتابعة دايماً.',
        },
        {
          num: '04',
          title: 'مراجعات دورية منتظمة',
          detail: 'تقييم منظم يحافظ على حماسك ويكشف أي نقطة محتاجة تعديل بدري.',
        },
        {
          num: '05',
          title: 'تعديل التمرين والتغذية',
          detail: 'مع تطور جسمك واستجابته، الخطة بتتعدل عشان تضمن استمرارية النتيجة.',
        },
        {
          num: '06',
          title: 'تواصل مباشر على واتساب',
          detail: 'بتتكلم مع أحمد بشكل مباشر لأي استفسار أو دعم يومي في التمرين والأكل.',
        },
        {
          num: '07',
          title: 'مكالمات كوتشينج',
          detail: 'مكالمات مباشرة لما تحتاج وضوح أكبر أو تخطيط أو دفعة للاستمرارية.',
        },
        {
          num: '08',
          title: 'التزام وتوجيه مستمر',
          detail: 'نظام واضح ومتابعة صادقة تساعدك تلتزم وتوصل لهدفك على المدى الطويل.',
        },
      ],
      cta: 'اسأل عن التفاصيل على واتساب',
    },
    transformations: {
      eyebrow: 'نتائج حقيقية للمتدربين',
      headline: 'تحولات اتبنت بالالتزام والاستمرارية.',
      intro:
        'صور حقيقية قبل وبعد من أرشيف المتدربين مع كوتش أحمد ياسر. اسحب المؤشر لمقارنة النتيجة بنفسك.',
      beforeLabel: 'قبل',
      afterLabel: 'بعد',
      dragHint: 'اسحب أو استخدم الأسهم للمقارنة',
      frontView: 'أمامي / رئيسي',
      backView: 'من الخلف',
      viewOriginal: 'عرض الصورة كاملة',
      closeModal: 'إغلاق المعاينة',
      sourceNote:
        'الأرقام والمدد المعروضة هنا هي فقط المذكورة بوضوح على الصور الأصلية المرفقة من الكوتش، بدون أي تعديل أو مبالغة.',
      ctaHeading: 'جاهز تبدأ رحلتك وتصنع نتيجتك؟',
      cta: 'ابدأ رحلتك على واتساب',
    },
    about: {
      eyebrow: 'تعرف على الكوتش',
      headline: '٤ سنوات خبرة عملية في التدريب.',
      lead: 'أنا أحمد ياسر — أونلاين فتنس كوتش بركز على النظام الواضح، العادات اللي تقدر تكمل عليها، والاهتمام الشخصي الحقيقي.',
      paragraphs: [
        'خلال الأربع سنين اللي فاتوا في مجال الفتنس والتدريب، شوفت حقيقة واحدة بتتكرر دايماً: النتائج الحقيقية مش بتيجي من الأنظمة القاسية أو الجداول المنسوخة. بتيجي من خطة متفصلة على حياتك الفعلية، ومعاها متابعة وتوجيه مستمر.',
        'سواء كنت مبتدئ لسه داخل الجيم أو عندك خبرة ومحتاج تكسر ثبات مستواك، بتشتغل معايا بشكل مباشر. بنظبط التمرين والتغذية والاستمرارية عشان دايماً تبقى عارف خطوتك الجاية إيه وليه.',
      ],
      facts: [
        { value: '٤ سنوات', label: 'خبرة في مجال اللياقة والتدريب' },
        { value: '1-ON-1', label: 'متابعة شخصية عن بُعد' },
        { value: 'أونلاين', label: 'تدرب مع أحمد من أي مكان' },
      ],
      primaryPhotoAlt: 'صورة لكوتش أحمد ياسر داخل الجيم',
      secondaryPhotoAlt: 'صورة خلفية بالأبيض والأسود لكوتش أحمد ياسر',
      cta: 'تواصل مع أحمد مباشرة',
    },
    process: {
      eyebrow: 'إزاي بنبدأ؟',
      headline: '٤ خطوات واضحة لبداية رحلتك.',
      steps: [
        {
          num: '01',
          title: 'تواصل',
          description: 'كلم أحمد مباشرة على واتساب وقوله إنك مهتم بالأونلاين كوتشينج وحابب تعرف التفاصيل.',
        },
        {
          num: '02',
          title: 'تقييم',
          description: 'بنناقش هدفك، مستواك الحالي، روتين يومك، واحتياجاتك الشخصية عشان نبدأ صح من الواقع.',
        },
        {
          num: '03',
          title: 'تخصيص',
          description: 'بتستلم خطة تدريب وتغذية مبنية خصيصاً حوالين ظروفك وأدواتك وأسلوب حياتك.',
        },
        {
          num: '04',
          title: 'تطور',
          description: 'بتمشي على الخطة مع متابعة مستمرة، تواصل مباشر، وتعديلات أول بأول عشان توصل لأفضل نتيجة.',
        },
      ],
      cta: 'ابدأ الخطوة الأولى على واتساب',
    },
    statement: {
      eyebrow: 'العقلية والانضباط',
      headline: 'كن أنت معيارك الحقيقي.',
      subcopy: 'مجهود موجه. نظام واضح. وتوجيه حقيقي يبدأ من مكانك الحالي وياخدك لقدام.',
      bgAlt: 'كوتش أحمد ياسر أمام جدار داكن في الجيم تحت إضاءة زرقاء خفيفة',
    },
    faq: {
      eyebrow: 'الأسئلة الشائعة',
      headline: 'كل اللي محتاج تعرفه قبل ما تبدأ.',
      items: [
        {
          q: 'الأونلاين كوتشينج بيتم إزاي؟',
          a: 'أول ما تتواصل مع أحمد على واتساب بتناقشوا هدفك وروتين يومك ومستواك الحالي. بعدها بتستلم خطة تمرين وتغذية مخصصة ليك، ومعاها متابعة مستمرة وتعديلات وتواصل مباشر.',
        },
        {
          q: 'هل المبتدئين يقدروا يشتركوا؟',
          a: 'أكيد. الخطة بتتفصل على نقطة بدايتك. لو لسه جديد في التمرين أو الأكل الصحي، البرنامج بيتبني عشان يأسسك صح ويعلمك الأداء السليم والعادات الثابتة خطوة بخطوة.',
        },
        {
          q: 'إزاي التمرين والتغذية بيتخصصوا ليا؟',
          a: 'كل خطة بتتبني حسب هدفك، خبرتك في التمرين، المعدات المتاحة، جدول يومك، والأكلات اللي بتفضلها — مش جدول جاهز بيتوزع على الكل.',
        },
        {
          q: 'المتابعة وقياس التقدم بيتموا إزاي؟',
          a: 'التقدم بيتابع بشكل مستمر من خلال المراجعات الدورية، تطوراتك في التمرين، ومراجعة الصور والملاحظات عشان يتم التعديل في الوقت الصح.',
        },
        {
          q: 'التواصل بيكون إزاي؟',
          a: 'بتتواصل مباشرة مع كوتش أحمد عبر واتساب، ومعاها مكالمات توجيه وقت الحاجة عشان تفضل ماشي بوضوح والتزام.',
        },
        {
          q: 'إزاي أبدأ الاشتراك؟',
          a: 'اضغط على أي زر واتساب في الموقع وابعت رسالة مباشرة لأحمد عشان تبدأوا الكلام فوراً.',
        },
        {
          q: 'الأسعار والتفاصيل إيه؟',
          a: 'تفاصيل الباقات والأسعار بتتشارك مباشرة على واتساب بعد ما نفهم هدفك ونوع المتابعة اللي محتاجها.',
        },
      ],
      bottomNote: 'عندك سؤال تاني قبل ما تبدأ؟',
      bottomCta: 'ابعت لأحمد على واتساب',
    },
    finalCta: {
      eyebrow: 'ابدأ الآن',
      headline: 'مستواك الجاي يبدأ من هنا.',
      subcopy: 'تدريب أونلاين مخصص، تغذية عملية، ودعم مباشر مستمر — والبداية رسالة واحدة على واتساب.',
      cta: 'ابدأ التدريب على واتساب',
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
