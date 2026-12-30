import { AyMarkSvg } from '@/components/brand/AyLogo';
import type { SiteContent } from '@/content/translations';

interface BrandStatementProps {
  content: SiteContent['statement'];
}

export function BrandStatement({ content }: BrandStatementProps) {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#090B0E] py-32 sm:py-44">
      {/* Full-width authentic atmospheric photo */}
      <img
        src="/images/coach/statement-brick.webp"
        alt={content.bgAlt}
        width={1800}
        height={2225}
        loading="lazy"
        className="statement-parallax pointer-events-none absolute inset-0 h-[120%] -top-[10%] w-full object-cover object-[50%_30%] opacity-55"
      />

      {/* Cinematic obsidian & subtle cobalt scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(9,11,14,0.88) 0%, rgba(9,11,14,0.42) 48%, rgba(9,11,14,0.92) 100%)',
        }}
      />

      {/* Subtle oversized AY watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.06]"
      >
        <AyMarkSvg className="w-[460px] max-w-[80vw] h-auto" accent={false} />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-8 reveal-up">
        <p className="tracking-eyebrow text-xs font-semibold tracking-[0.28em] text-[#4F77F5] uppercase">
          {content.eyebrow}
        </p>
        <h2 className="mt-5 font-display text-[clamp(2.8rem,7.2vw,6.2rem)] font-extrabold leading-[0.94] text-[#EEECE6] uppercase">
          {content.headline}
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#EEECE6]/78 sm:text-lg">
          {content.subcopy}
        </p>
      </div>
    </section>
  );
}
