import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { AyEmblem3D } from '@/components/brand/AyEmblem3D';
import { buildWhatsAppUrl, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  locale: Locale;
  content: SiteContent['hero'];
}

/**
 * Hero — Luxury Sports Campaign Visual Direction
 *
 * Distinct tonal architecture: warm Bone-White outer editorial frame
 * surrounding an expanding Midnight-Slate studio stage, with Coach Ahmed
 * (IMG_6852.JPG) as the sharp foreground focal point and the brushed-titanium
 * 3D AY sculpture integrated into the architectural background depth plane.
 *
 * Choreographed timeline (~1.4s total, 60fps GPU transforms, zero blank state):
 *   0.00–0.25s : Sharp photographic frame immediately visible.
 *   0.25–0.85s : Stage expands smoothly to full-bleed viewport composition.
 *   0.55–1.10s : Synchronized whole-line masked headline reveal.
 *   0.85–1.35s : Supporting copy and high-contrast primary CTA settle.
 */
export function HeroSection({ locale, content }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const photoWrapRef = useRef<HTMLDivElement | null>(null);
  const photoRef = useRef<HTMLImageElement | null>(null);
  const emblemRef = useRef<HTMLDivElement | null>(null);

  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;
  const whatsappUrl = buildWhatsAppUrl(locale);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // 0.00–0.85s: Outer architectural stage expands smoothly to full-bleed
      if (stageRef.current) {
        tl.fromTo(
          stageRef.current,
          { clipPath: 'inset(2.5% 2.5% 2.5% 2.5% round 4px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 0px)',
            duration: 0.85,
            ease: 'power4.out',
          },
          0
        );
      }

      // Foreground coach & background depth move together smoothly
      if (photoWrapRef.current) {
        tl.fromTo(
          photoWrapRef.current,
          { scale: 1.06, y: 12 },
          { scale: 1, y: 0, duration: 0.9, ease: 'power3.out', clearProps: 'transform' },
          0
        );
      }

      if (emblemRef.current) {
        tl.fromTo(
          emblemRef.current,
          { scale: 0.92, opacity: 0.35 },
          { scale: 1, opacity: 0.85, duration: 0.95, ease: 'power3.out', clearProps: 'transform' },
          0.15
        );
      }

      // 0.55–1.10s: Whole-line masked typography reveal (preserves Arabic shaping)
      tl.fromTo(
        '.hero-line',
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: 'power4.out',
          clearProps: 'transform',
        },
        0.5
      );

      // 0.85–1.35s: Supporting copy and primary CTA settle
      tl.fromTo(
        '.hero-settle',
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
        0.82
      );

      // Scroll continuation: subtle depth separation between coach and 3D plane
      if (photoRef.current && sectionRef.current) {
        gsap.to(photoRef.current, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [locale]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#EEECE6] text-[#EEECE6]"
    >
      {/* Expanding Midnight-Slate Architectural Stage */}
      <div
        ref={stageRef}
        className="relative min-h-[100svh] w-full overflow-hidden bg-[#101620] flex items-end lg:items-center pt-24 pb-12 sm:pb-16 lg:py-24"
      >
        {/* Layered Architectural Studio Environment (replaces flat black) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: isRtl
              ? 'radial-gradient(ellipse 70% 80% at 24% 48%, #1E2C40 0%, #121A26 52%, #0B0F17 100%)'
              : 'radial-gradient(ellipse 70% 80% at 76% 48%, #1E2C40 0%, #121A26 52%, #0B0F17 100%)',
          }}
        />

        {/* Integrated 3D Brushed-Titanium AY Sculpture in the architectural depth plane */}
        <div
          ref={emblemRef}
          aria-hidden="true"
          className={`pointer-events-none absolute top-1/2 -translate-y-1/2 z-[1] h-[340px] w-[420px] sm:h-[440px] sm:w-[560px] lg:h-[540px] lg:w-[680px] opacity-85 ${
            isRtl
              ? 'left-[-4%] sm:left-[2%] lg:left-[6%]'
              : 'right-[-4%] sm:right-[2%] lg:right-[6%]'
          }`}
        >
          <AyEmblem3D
            className="h-full w-full"
            interactive
            scale={1.08}
            cobaltIntensity={1.35}
            particles={false}
          />
        </div>

        {/* Sharp Foreground Coach Focal Frame (IMG_6852.JPG — never mirrored) */}
        <div
          ref={photoWrapRef}
          className={`pointer-events-none absolute inset-y-0 z-[2] w-full lg:w-[54%] xl:w-[50%] flex items-end justify-center ${
            isRtl ? 'left-0 lg:justify-start' : 'right-0 lg:justify-end'
          }`}
        >
          <div className="relative h-full w-full max-w-[780px] overflow-hidden">
            <picture>
              <source
                media="(max-width: 640px)"
                srcSet="/images/coach/hero-coach-6852-mobile.webp"
                type="image/webp"
              />
              <img
                ref={photoRef}
                src="/images/coach/hero-coach-6852.webp"
                alt={content.portraitAlt}
                width={1562}
                height={2065}
                fetchPriority="high"
                className="h-full w-full object-cover object-[50%_14%] will-change-transform"
              />
            </picture>

            {/* Clean edge feathering only at boundaries — keeps Ahmed crisp and natural */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background: isRtl
                  ? 'linear-gradient(270deg, #101620 0%, rgba(16,22,32,0.55) 14%, transparent 36%, transparent 82%, rgba(16,22,32,0.65) 100%)'
                  : 'linear-gradient(90deg, #101620 0%, rgba(16,22,32,0.55) 14%, transparent 36%, transparent 82%, rgba(16,22,32,0.65) 100%)',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(16,22,32,0.45) 0%, transparent 22%, transparent 72%, rgba(11,15,23,0.96) 100%)',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 lg:hidden"
              style={{
                background:
                  'linear-gradient(180deg, rgba(16,22,32,0.22) 0%, rgba(16,22,32,0.12) 38%, rgba(11,15,23,0.88) 72%, #0B0F17 100%)',
              }}
            />
          </div>
        </div>

        {/* Editorial Typography & High-Contrast Conversion */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="max-w-2xl xl:max-w-3xl pt-[34svh] sm:pt-[34svh] lg:pt-6">
            {/* Eyebrow */}
            <div className="hero-settle mb-5 flex items-center gap-4">
              <span className="h-[2px] w-10 bg-[#345DDF]" aria-hidden="true" />
              <p className="tracking-eyebrow text-[11px] font-semibold tracking-[0.26em] text-[#EEECE6]/85 uppercase sm:text-xs">
                {content.eyebrow}
              </p>
            </div>

            {/* Whole-line masked headline (independent EN & AR rhythm) */}
            <h1
              className={`font-display font-extrabold text-[#EEECE6] ${
                isRtl
                  ? 'text-[clamp(2.65rem,6.6vw,5.4rem)] leading-[1.26]'
                  : 'text-[clamp(3.1rem,7.8vw,6.6rem)] leading-[0.96] tracking-[-0.03em]'
              }`}
            >
              <span className="block overflow-hidden pb-1">
                <span className="hero-line block will-change-transform">
                  {content.headlineLine1}
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span className="hero-line block text-[#4F77F5] will-change-transform">
                  {content.headlineLine2}
                </span>
              </span>
            </h1>

            {/* Supporting copy */}
            <p className="hero-settle mt-6 max-w-lg text-base leading-relaxed text-[#EEECE6]/86 sm:text-lg">
              {content.subcopy}
            </p>

            {/* Coach identity */}
            <p className="hero-settle mt-3.5 text-xs font-medium tracking-[0.06em] text-[#929BA5] sm:text-sm">
              {content.coachIdentity}
            </p>

            {/* High-contrast Bone-White Primary CTA + Editorial Secondary Link */}
            <div className="hero-settle mt-9 flex flex-wrap items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center gap-3 bg-[#EEECE6] px-8 text-sm font-bold text-[#090B0E] transition-colors hover:bg-[#345DDF] hover:text-white"
              >
                <span>{content.primaryCta}</span>
                <ArrowIcon className="h-4 w-4" />
              </a>

              <a
                href="#transformations"
                className="inline-flex h-14 items-center gap-2.5 border border-[#EEECE6]/30 bg-[#0B0F17]/50 backdrop-blur-sm px-7 text-sm font-semibold text-[#EEECE6] transition-colors hover:border-[#EEECE6] hover:bg-white/10"
              >
                <span>{content.secondaryCta}</span>
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>

            {/* Online coaching clarity strip */}
            <div className="hero-settle mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/15 pt-5 text-xs font-medium text-[#EEECE6]/80">
              {content.quickFocus.map((item, idx) => (
                <div key={item} className="flex items-center gap-2.5">
                  <span className="font-display text-xs font-bold text-[#4F77F5]">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
