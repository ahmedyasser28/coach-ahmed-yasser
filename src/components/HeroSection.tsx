import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight, Play } from 'lucide-react';
import { buildWhatsAppUrl, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';
import { AyEmblem3D } from '@/components/brand/AyEmblem3D';

interface HeroSectionProps {
  locale: Locale;
  content: SiteContent['hero'];
}

/**
 * Chapter 01 — Flagship Athletic Campaign Opening
 * Choreographed ~1.35s entrance (runs once on initial mount, never replays on language toggle):
 *   0.00–0.25s : Sharp photographic frame immediately visible (no blank screen, no loader)
 *   0.25–0.85s : Architectural titanium frame expands smoothly into full-bleed campaign canvas
 *   0.55–1.10s : Whole-line masked editorial typography reveal (preserves Arabic ligatures)
 *   0.85–1.35s : Supporting proposition, 3D AY depth plaque, and primary WhatsApp CTA settle
 */
export function HeroSection({ locale, content }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const photoRef = useRef<HTMLImageElement | null>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (hasAnimatedRef.current || !sectionRef.current) return;
    hasAnimatedRef.current = true;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // 0.00-0.80s: Photographic frame expands cleanly from sharp framed editorial plate to full-bleed
      if (frameRef.current) {
        tl.fromTo(
          frameRef.current,
          { clipPath: 'inset(5% 6% 6% 6% round 14px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 0.8, ease: 'power4.inOut' },
          0.0
        );
      }
      if (photoRef.current) {
        tl.fromTo(
          photoRef.current,
          { scale: 1.06 },
          { scale: 1.0, duration: 1.05, ease: 'power3.out' },
          0.0
        );
      }

      // 0.42-0.98s: Whole-line masked typography reveal (preserves Arabic ligatures)
      tl.fromTo(
        '.hero-line-inner',
        { yPercent: 100, opacity: 0.01 },
        { yPercent: 0, opacity: 1, duration: 0.58, stagger: 0.1, ease: 'power4.out' },
        0.42
      );

      // 0.72-1.20s: Supporting copy, CTA & 3D AY depth plaque settle
      tl.fromTo(
        '.hero-settle',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.48, stagger: 0.07, ease: 'power3.out' },
        0.72
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const isAr = locale === 'ar';

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#090B0E] text-[#EEECE6]"
    >
      {/* Full-Bleed Architectural Photographic Stage */}
      <div
        ref={frameRef}
        className="absolute inset-0 will-change-[clip-path]"
      >
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet="/generated/photos/hero-campaign-desktop.webp"
            type="image/webp"
          />
          <img
            ref={photoRef}
            src="/generated/photos/hero-campaign-mobile.webp"
            alt={content.portraitAlt}
            fetchPriority="high"
            decoding="sync"
            className="h-full w-full object-cover object-[50%_18%] sm:object-[58%_16%] lg:object-[64%_14%] will-change-transform"
          />
        </picture>

        {/* Directional editorial light-falloff preserving full clarity on Coach Ahmed */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#090B0E] via-[#090B0E]/30 to-[#090B0E]/45"
        />
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${
            isAr
              ? 'bg-gradient-to-l from-[#090B0E]/88 via-[#090B0E]/38 to-transparent'
              : 'bg-gradient-to-r from-[#090B0E]/88 via-[#090B0E]/38 to-transparent'
          }`}
        />
      </div>

      {/* Subtle architectural hairline grid accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-20 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent"
      />

      {/* Foreground Editorial Composition */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-between px-5 pt-28 pb-10 sm:px-8 lg:px-12 lg:pt-32 lg:pb-12">
        {/* Top Metadata Strip */}
        <div className="hero-settle flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#345DDF] shadow-[0_0_14px_#345DDF]" />
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-editorial text-[#EEECE6]/85">
              {content.eyebrow}
            </span>
          </div>
          <span className="hidden md:inline-block text-xs font-medium text-[#929BA5]">
            {content.coachIdentity}
          </span>
        </div>

        {/* Lower Editorial Split: Monumental Typography + Integrated 3D AY Signature Plaque */}
        <div className="mt-auto grid grid-cols-1 items-end gap-8 pt-24 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-8">
            <h1
              className={`font-display font-extrabold text-[#EEECE6] ${
                isAr
                  ? 'text-[clamp(2.15rem,6vw,4.7rem)] leading-[1.18]'
                  : 'text-[clamp(1.95rem,5.2vw,4.85rem)] leading-[1.02] tracking-[-0.03em]'
              }`}
            >
              <span className="line-mask pb-1">
                <span className="hero-line-inner block">{content.headlineLine1}</span>
              </span>
              <span className="line-mask mt-0.5 sm:mt-1.5 pb-1.5">
                <span className="hero-line-inner block text-[#EEECE6]">
                  {content.headlineLine2}
                </span>
              </span>
            </h1>

            <p className="hero-settle mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#EEECE6]/82">
              {content.subcopy}
            </p>

            {/* Primary Conversion Action + Secondary Results Anchor */}
            <div className="hero-settle mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <a
                href={buildWhatsAppUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-flagship h-13 sm:h-14 rounded-full bg-[#EEECE6] px-7 sm:px-8 text-sm sm:text-[15px] font-bold text-[#090B0E] shadow-[0_14px_40px_rgba(0,0,0,0.45)] hover:bg-[#345DDF] hover:text-white hover:shadow-[0_16px_44px_rgba(52,93,223,0.4)]"
              >
                <span>{content.primaryCta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#transformations"
                className="inline-flex h-13 sm:h-14 items-center gap-2.5 rounded-full border border-white/22 bg-[#090B0E]/45 px-6 text-sm font-semibold text-[#EEECE6] backdrop-blur-md transition-colors hover:border-white/45 hover:bg-white/10"
              >
                <span>{content.secondaryCta}</span>
                <ArrowDownRight className="h-4 w-4 text-[#5B82FF]" />
              </a>
            </div>

            {/* Concise 3-pillar focus bar */}
            <div className="hero-settle mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/14 pt-5 text-xs sm:text-[13px] font-medium text-[#929BA5]">
              {content.quickFocus.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-2.5">
                  <span className="font-mono text-[10px] text-[#5B82FF]">
                    0{idx + 1}
                  </span>
                  <span className="text-[#EEECE6]/85">{item}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Integrated Live 3D Brushed Titanium AY Emblem Plaque (Desktop) */}
          <div className="hero-settle hidden lg:col-span-4 lg:flex lg:justify-end">
            <a
              href="#brand-film"
              className="group relative flex w-full max-w-[300px] flex-col overflow-hidden rounded-2xl border border-white/14 bg-[#0D121B]/72 p-4 backdrop-blur-xl transition-all duration-500 hover:border-[#5B82FF]/50 hover:bg-[#111826]/85"
            >
              <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-editorial text-[#929BA5]">
                <span>{isAr ? 'هوية العلامة ثلاثية الأبعاد' : 'AY · 3D BRAND SIGNATURE'}</span>
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/15 text-[#EEECE6] transition-colors group-hover:border-[#5B82FF] group-hover:bg-[#345DDF]">
                  <Play className="h-2.5 w-2.5 fill-current" />
                </span>
              </div>
              <div className="relative mt-2 h-36 w-full">
                <AyEmblem3D className="h-full w-full" interactive scale={1.08} particles={false} />
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-[#EEECE6]/75">
                <span>{isAr ? 'شاهد الفيلم السينمائي' : 'Watch Brand Film'}</span>
                <span className="font-mono text-[#5B82FF]">00:05</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
