import { useEffect, useState } from 'react';
import { CONTENT } from '@/content/translations';
import type { Locale } from '@/config/site';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { BrandFilmInterlude } from '@/components/BrandFilmInterlude';
import { CoachingExperience } from '@/components/CoachingExperience';
import { TransformationsSection } from '@/components/TransformationsSection';
import { AboutCoach } from '@/components/AboutCoach';
import { TrainingFilmSection } from '@/components/TrainingFilmSection';
import { ProcessTimeline } from '@/components/ProcessTimeline';
import { FaqSection } from '@/components/FaqSection';
import { FinalCta } from '@/components/FinalCta';
import { Footer } from '@/components/Footer';
import { MobileWhatsAppBar } from '@/components/MobileWhatsAppBar';

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang');
  if (queryLang === 'ar' || queryLang === 'en') return queryLang;
  const saved = window.localStorage.getItem('ay-coach-locale');
  if (saved === 'ar' || saved === 'en') return saved;
  return 'en';
}

export function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const content = CONTENT[locale];

  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = locale === 'ar' ? 'rtl' : 'ltr';
    document.title = content.seo.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', content.seo.description);
    }

    window.localStorage.setItem('ay-coach-locale', locale);
  }, [locale, content.seo.title, content.seo.description]);

  const handleToggleLocale = () => {
    setLocale((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  return (
    <div className="min-h-screen bg-[#090B0E] text-[#EEECE6]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[60] focus:rounded-full focus:bg-[#345DDF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {content.skipToContent}
      </a>

      <Navbar
        locale={locale}
        content={content.nav}
        onToggleLocale={handleToggleLocale}
      />

      <main id="main-content">
        <HeroSection locale={locale} content={content.hero} />
        <BrandFilmInterlude locale={locale} content={content.statement} />
        <CoachingExperience locale={locale} content={content.experience} />
        <TransformationsSection locale={locale} content={content.transformations} />
        <AboutCoach locale={locale} content={content.about} />
        <TrainingFilmSection locale={locale} />
        <ProcessTimeline locale={locale} content={content.process} />
        <FaqSection locale={locale} content={content.faq} />
        <FinalCta locale={locale} content={content.finalCta} />
      </main>

      <Footer locale={locale} content={content.footer} nav={content.nav} />
      <MobileWhatsAppBar locale={locale} content={content.mobileBar} />
    </div>
  );
}

export default App;
