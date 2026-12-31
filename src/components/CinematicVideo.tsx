import { useEffect, useRef, useState } from 'react';

interface CinematicVideoProps {
  webmSrc: string;
  posterSrc: string;
  alt: string;
  className?: string;
  loop?: boolean;
  priority?: boolean;
}

/**
 * Performance-managed cinematic video component:
 * - Never autoplays audible sound (strictly muted, playsInline).
 * - Automatically pauses when scrolled out of viewport via IntersectionObserver.
 * - Respects prefers-reduced-motion by showing the crisp high-res WebP poster.
 * - Graceful poster fallback if video decoding fails.
 */
export function CinematicVideo({
  webmSrc,
  posterSrc,
  alt,
  className = '',
  loop = true,
  priority = false,
}: CinematicVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || reducedMotion || videoFailed) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          el.play().catch(() => {
            // Autoplay blocked; poster remains sharp
          });
        } else {
          el.pause();
        }
      },
      { threshold: 0.12 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [reducedMotion, videoFailed]);

  if (reducedMotion || videoFailed) {
    return (
      <img
        src={posterSrc}
        alt={alt}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
      />
    );
  }

  return (
    <video
      ref={videoRef}
      className={className}
      poster={posterSrc}
      muted
      playsInline
      loop={loop}
      preload={priority ? 'auto' : 'metadata'}
      aria-label={alt}
      onError={() => setVideoFailed(true)}
    >
      <source src={webmSrc} type="video/webm" />
    </video>
  );
}
