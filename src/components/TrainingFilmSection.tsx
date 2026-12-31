import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Pause, Play } from 'lucide-react';
import type { Locale } from '@/config/site';
import { TRAINING_CLIPS } from '@/data/trainingFilm';
import { AyMarkSvg } from '@/components/brand/AyLogo';

gsap.registerPlugin(ScrollTrigger);

interface TrainingFilmSectionProps {
  locale: Locale;
}

/**
 * Chapter 06 — "Discipline in Motion" / "PRACTICE WHAT I PREACH."
 * Placed after About Coach and before Coaching Process.
 * - Data-driven via TRAINING_CLIPS (hides cleanly if no valid clip is configured).
 * - Zero initial-load video bandwidth: mounts video source ONLY when scrolled near viewport.
 * - Loads ONLY the matching desktop (1080p) OR mobile (720p) variant — never both.
 * - Strictly muted (audio stripped in production) so it never conflicts with Quran recitation.
 */
export function TrainingFilmSection({ locale }: TrainingFilmSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [shouldLoad, setShouldLoad] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const clip = TRAINING_CLIPS[0];
  const isAr = locale === 'ar';

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqMobile = window.matchMedia('(max-width: 767px)');
    setReducedMotion(mqMotion.matches);
    setIsMobileViewport(mqMobile.matches);

    const onMotion = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    const onMobile = (e: MediaQueryListEvent) => setIsMobileViewport(e.matches);
    mqMotion.addEventListener('change', onMotion);
    mqMobile.addEventListener('change', onMobile);
    return () => {
      mqMotion.removeEventListener('change', onMotion);
      mqMobile.removeEventListener('change', onMobile);
    };
  }, []);

  // Lazy load video only when approaching viewport + auto-pause when offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !clip) return;

    const loadIo = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          loadIo.disconnect();
        }
      },
      { rootMargin: '260px 0px' }
    );
    loadIo.observe(el);

    return () => loadIo.disconnect();
  }, [clip]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !shouldLoad || reducedMotion || videoFailed) return;

    const playIo = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        if (visible && isPlaying) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      },
      { threshold: 0.15 }
    );
    playIo.observe(vid);
    return () => playIo.disconnect();
  }, [shouldLoad, isPlaying, reducedMotion, videoFailed]);

  // Subtle scroll-linked cinematic reveal
  useEffect(() => {
    const el = sectionRef.current;
    const frame = frameRef.current;
    if (!el || !frame) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame,
        { scale: 0.95, opacity: 0.85 },
        {
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            end: 'top 28%',
            scrub: 0.55,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  if (!clip) return null;

  const activeWebm = isMobileViewport ? clip.mobileWebm : clip.desktopWebm;
  const activeMp4 = isMobileViewport ? clip.mobileMp4 : clip.desktopMp4;

  const handleTogglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="discipline"
      ref={sectionRef}
      className="relative bg-[#090B0E] py-20 sm:py-28 lg:py-32 text-[#EEECE6]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Chapter Header */}
        <div className="grid grid-cols-1 gap-6 border-b border-white/12 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3">
              <AyMarkSvg className="h-4 w-5.5" accent />
              <p className="text-[11px] font-bold uppercase tracking-editorial text-[#5B82FF]">
                {isAr ? 'الانضباط في الحركة' : 'DISCIPLINE IN MOTION'}
              </p>
            </div>
            <h2
              className={`mt-3 font-display font-extrabold text-[#EEECE6] ${
                isAr
                  ? 'text-3xl sm:text-5xl lg:text-[3.4rem]'
                  : 'text-4xl sm:text-6xl lg:text-[4.4rem] leading-[0.92] tracking-[-0.015em] uppercase'
              }`}
            >
              {isAr ? 'اللي بطلبه منك، بطبقه على نفسي.' : 'PRACTICE WHAT I PREACH.'}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base leading-relaxed text-[#929BA5]">
              {clip.caption[locale]}
            </p>
          </div>
        </div>

        {/* Full-Width Cinematic Training Film Canvas */}
        <div
          ref={frameRef}
          className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/14 bg-[#07090D] shadow-[0_32px_90px_rgba(0,0,0,0.65)] will-change-transform"
        >
          {reducedMotion || videoFailed || !shouldLoad ? (
            <img
              src={clip.poster}
              alt={
                isAr
                  ? 'فيلم تدريبي حقيقي لكوتش أحمد ياسر داخل الجيم'
                  : 'Coach Ahmed Yasser authentic gym training film'
              }
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          ) : (
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              poster={clip.poster}
              muted
              playsInline
              loop
              preload="none"
              aria-label={
                isAr
                  ? 'فيلم تدريبي حقيقي لكوتش أحمد ياسر'
                  : 'Coach Ahmed Yasser gym training montage'
              }
              onError={() => setVideoFailed(true)}
            >
              {activeMp4 && <source src={activeMp4} type="video/mp4" />}
              <source src={activeWebm} type="video/webm" />
            </video>
          )}

          {/* Subtle Editorial Bottom Control Bar */}
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#090B0E]/88 via-[#090B0E]/20 to-transparent px-5 py-4 sm:px-8 sm:py-6">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#345DDF]" />
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-[#EEECE6]/85">
                {isAr ? 'تدريب حقيقي · كوتش أحمد ياسر' : 'AUTHENTIC TRAINING FOOTAGE · COACH AHMED'}
              </span>
            </div>

            {!reducedMotion && !videoFailed && shouldLoad && (
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline font-mono text-xs text-[#929BA5]" dir="ltr">
                  {clip.durationLabel}
                </span>
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={isPlaying ? (isAr ? 'إيقاف الفيديو' : 'Pause film') : (isAr ? 'تشغيل الفيديو' : 'Play film')}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/22 bg-[#090B0E]/65 text-[#EEECE6] backdrop-blur-md transition-colors hover:border-[#5B82FF] hover:bg-[#345DDF]"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
