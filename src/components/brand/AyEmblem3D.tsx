import { useEffect, useRef, useState } from 'react';
import { AyMarkSvg } from '@/components/brand/AyLogo';
import { AyEmblemScene } from '@/scenes/AyEmblemScene';

interface AyEmblem3DProps {
  className?: string;
  interactive?: boolean;
  scale?: number;
  cobaltIntensity?: number;
  particles?: boolean;
}

export function AyEmblem3D({
  className = '',
  interactive = true,
  scale = 1,
  cobaltIntensity = 1.2,
  particles = false,
}: AyEmblem3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const scene = new AyEmblemScene({
      container: el,
      mode: 'ambient',
      interactive,
      scale,
      cobaltIntensity,
      particles,
      onUnsupported: () => setFallback(true),
    });

    return () => {
      scene.dispose();
    };
  }, [interactive, scale, cobaltIntensity, particles]);

  if (fallback) {
    return (
      <div
        className={`flex items-center justify-center ${className}`}
        aria-hidden="true"
      >
        <AyMarkSvg className="w-3/5 h-auto opacity-85" accent />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative select-none ${className}`}
      aria-hidden="true"
    />
  );
}
