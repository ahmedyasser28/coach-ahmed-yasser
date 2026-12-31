import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CinematicVideo } from '@/components/CinematicVideo';
import type { Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';

gsap.registerPlugin(ScrollTrigger);

interface BrandFilmInterludeProps {
  locale: Locale;
  content: SiteContent['statement'];
}

/**
 * Chapter 02 — Cinematic 3D AY Brand Signature Interlude
 * Integrates Film A (1080p 3D brushed titanium AY reveal) inside a scroll-expanding
 * architectural viewport with editorial manifesto typography.
 */
export function BrandFilmInterlude({ locale, content }: BrandFilmInterludeProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const isAr = locale === 'ar';

  useEffect(() => {
    const el = sectionRef.current;
    const frame = frameRef.current;
    if (!el || !frame) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame,
        { scale: 0.94, borderRadius: '28px' },
        {
          scale: 1,
          borderRadius: '16px',
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            end: 'top 25%',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="brand-film"
      ref={sectionRef}
      className="relative bg-[#090B0E] py-16 sm:py-24 lg:py-28 text-[#EEECE6]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/12 pb-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-editorial text-[#5B82FF]">
              {content.eyebrow}
            </p>
            <h2
              className={`mt-2 font-display font-extrabold text-[#EEECE6] ${
                isAr
                  ? 'text-2xl sm:text-4xl lg:text-5xl'
                  : 'text-3xl sm:text-5xl lg:text-[3.8rem] leading-[0.94] tracking-[-0.015em] uppercase'
              }`}
            >
              {content.headline}
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#929BA5]">
            {content.subcopy}
          </p>
        </div>

        {/* Widescreen 1080p 3D Brushed Titanium AY Brand Film */}
        <div
          ref={frameRef}
          className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#07090D] shadow-[0_32px_90px_rgba(0,0,0,0.65)] will-change-transform"
        >
          <CinematicVideo
            webmSrc="/generated/videos/ay-brand-signature.webm"
            posterSrc="/generated/videos/ay-brand-signature-poster.webp"
            alt={
              isAr
                ? 'فيلم الهوية البصرية ثلاثية الأبعاد لشعار AY بالتيتانيوم المصقول'
                : '3D brushed titanium AY brand signature film'
            }
            className="h-full w-full object-cover"
          />

          {/* Subtle architectural HUD metadata overlay */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#090B0E]/85 via-[#090B0E]/20 to-transparent px-5 py-4 sm:px-8 sm:py-6">
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-[#EEECE6]/75">
              AY · BRUSHED TITANIUM MONOLITH
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-xs text-[#5B82FF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#345DDF]" />
              {isAr ? 'دقة في كل تفصيلة' : 'PRECISION IN MOTION'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
