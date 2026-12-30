import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { CoachingExperience } from '@/components/CoachingExperience';
import { TransformationsSection } from '@/components/TransformationsSection';
import { AboutCoach } from '@/components/AboutCoach';
import { ProcessTimeline } from '@/components/ProcessTimeline';
import { BrandStatement } from '@/components/BrandStatement';
import { FaqSection } from '@/components/FaqSection';
import { FinalCta } from '@/components/FinalCta';
import { Footer } from '@/components/Footer';
import { MobileWhatsAppBar } from '@/components/MobileWhatsAppBar';
import { CONTENT } from '@/content/translations';
import type { Locale } from '@/config/site';
import { audioEngine } from '@/lib/audio';

gsap.registerPlugin(ScrollTrigger);

const LOCALE_STORAGE_KEY = 'coach-ahmed-locale';

function getInitialLocale(): Locale {
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored === 'ar' || stored === 'en') return stored;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [audioOn, setAudioOn] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const content = CONTENT[locale];

  // Sync HTML lang, dir, title, and meta description whenever locale changes
  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = locale === 'ar' ? 'rtl' : 'ltr';
    document.title = content.seo.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', content.seo.description);
    }

    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // ignore storage errors
    }
  }, [locale, content.seo.description, content.seo.title]);

  // Refined GSAP entrance & scroll choreography (runs once on mount, respects prefers-reduced-motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      // Prompt subtle hero entrance — content stays readable immediately
      gsap.from('.hero-stagger > *', {
        y: 16,
        duration: 0.55,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform',
      });

      // Gentle scroll-linked motion without hiding sections behind opacity: 0 on locale switch
      gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 22,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      });

      // Subtle atmospheric parallax on hero photo & BrandStatement background
      const heroPhoto = document.querySelector('.hero-photo');
      if (heroPhoto) {
        gsap.to(heroPhoto, {
          yPercent: 10,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: '#top',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      const parallaxBg = document.querySelector('.statement-parallax');
      if (parallaxBg) {
        gsap.to(parallaxBg, {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: parallaxBg.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleToggleLocale = () => {
    setLocale((prev) => (prev === 'en' ? 'ar' : 'en'));
    audioEngine.playTick();
  };

  const handleToggleAudio = async () => {
    const nextState = await audioEngine.toggle();
    setAudioOn(nextState);
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-[#090B0E] text-[#EEECE6]">
      <a href="#main-content" className="skip-link">
        {content.skipToContent}
      </a>

      <Navbar
        locale={locale}
        content={content.nav}
        onToggleLocale={handleToggleLocale}
        audioOn={audioOn}
        onToggleAudio={handleToggleAudio}
      />

      <main id="main-content">
        <HeroSection locale={locale} content={content.hero} />
        <CoachingExperience locale={locale} content={content.experience} />
        <TransformationsSection
          locale={locale}
          content={content.transformations}
        />
        <AboutCoach locale={locale} content={content.about} />
        <ProcessTimeline locale={locale} content={content.process} />
        <BrandStatement content={content.statement} />
        <FaqSection locale={locale} content={content.faq} />
        <FinalCta locale={locale} content={content.finalCta} />
      </main>

      <Footer
        locale={locale}
        content={content.footer}
        nav={content.nav}
        onSetLocale={setLocale}
      />

      <MobileWhatsAppBar locale={locale} content={content.mobileBar} />
    </div>
  );
}
