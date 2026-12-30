import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AyMarkSvg } from '@/components/brand/AyLogo';
import { AyEmblemScene } from '@/scenes/AyEmblemScene';
import type { Locale } from '@/config/site';

gsap.registerPlugin(ScrollTrigger);

interface Signature3DTransitionProps {
  locale: Locale;
}

/**
 * Signature scroll-driven 3D cinematic chapter between Hero and Online Coaching.
 * The pixel-accurate brushed-titanium AY sculpture rotates across 3D space and
 * accelerates forward toward the camera as the visitor scrolls — using real
 * WebGL geometry, RoomEnvironment reflections, and cobalt bevel lighting.
 */
export function Signature3DTransition({ locale }: Signature3DTransitionProps) {
  const wrapperRef = useRef<HTMLElement | null>(null);
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLDivElement | null>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const host = canvasHostRef.current;
    const wrapper = wrapperRef.current;
    if (!host || !wrapper) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const scene = new AyEmblemScene({
      container: host,
      mode: 'scroll-transition',
      interactive: true,
      scale: 1.0,
      cobaltIntensity: 1.45,
      particles: true,
      onUnsupported: () => setFallback(true),
    });

    if (prefersReduced) {
      return () => scene.dispose();
    }

    const st = ScrollTrigger.create({
      trigger: wrapper,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        scene.setScrollProgress(self.progress);
        if (headlineRef.current) {
          // Fade & scale headline softly as emblem flies past the camera
          const fadeOut = Math.max(0, 1 - Math.max(0, self.progress - 0.52) / 0.34);
          headlineRef.current.style.opacity = String(fadeOut);
          headlineRef.current.style.transform = `translate3d(0, ${-self.progress * 36}px, 0)`;
        }
      },
    });

    return () => {
      st.kill();
      scene.dispose();
    };
  }, []);

  const isAr = locale === 'ar';

  return (
    <section
      ref={wrapperRef}
      aria-label={isAr ? 'هوية كوتش أحمد ياسر ثلاثية الأبعاد' : 'Coach Ahmed Yasser 3D Identity'}
      className="relative h-[165svh] bg-[#06080B] border-t border-white/10"
    >
      {/* Sticky full-viewport WebGL stage */}
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden">
        {/* Deep studio backdrop glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 52%, rgba(52,93,223,0.18) 0%, rgba(15,22,34,0.4) 38%, rgba(6,8,11,1) 76%)',
          }}
        />

        {/* WebGL 3D Sculpture Canvas */}
        {fallback ? (
          <div className="flex items-center justify-center">
            <AyMarkSvg className="w-64 sm:w-80 h-auto opacity-85" accent />
          </div>
        ) : (
          <div
            ref={canvasHostRef}
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
          />
        )}

        {/* Editorial caption anchored cleanly below the sculpture with dark scrim for high contrast */}
        <div
          ref={headlineRef}
          className="pointer-events-none absolute inset-x-0 bottom-12 sm:bottom-16 z-10 px-5 text-center will-change-transform"
        >
          <div
            className="mx-auto inline-block px-6 py-3"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(6,8,11,0.88) 0%, rgba(6,8,11,0.45) 65%, transparent 100%)',
            }}
          >
            <p className="tracking-eyebrow text-[11px] font-semibold tracking-[0.34em] text-[#7DA0FF] uppercase">
              {isAr ? 'أحمد ياسر · أونلاين كوتشينج' : 'AHMED YASSER · REMOTE COACHING'}
            </p>
            <p className="mt-2 font-display text-2xl font-bold tracking-[0.06em] text-[#EEECE6] sm:text-3xl uppercase">
              {isAr ? 'انضباط. نظام. نتائج حقيقية.' : 'DISCIPLINE. STRUCTURE. REAL RESULTS.'}
            </p>
          </div>
        </div>

        {/* Bottom seamless transition fade into next section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090B0E] to-transparent"
        />
      </div>
    </section>
  );
}
