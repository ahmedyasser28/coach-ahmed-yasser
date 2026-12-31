import { AyMarkSvg } from '@/components/brand/AyLogo';
import type { SiteContent } from '@/content/translations';

interface BrandStatementProps {
  content: SiteContent['statement'];
}

export function BrandStatement({ content }: BrandStatementProps) {
  return (
    <section className="relative overflow-hidden bg-[#090B0E] py-32 sm:py-44">
      {/* Atmospheric gym photograph (IMG_5479) with scroll parallax */}
      <img
        src="/images/coach/hero-athletic.webp"
        alt={content.bgAlt}
        width={1920}
        height={2372}
        loading="lazy"
        className="statement-parallax pointer-events-none absolute inset-0 h-[120%] -top-[10%] w-full object-cover object-[64%_28%] opacity-55"
      />

      {/* Directional vignette protecting foreground typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(9,11,14,0.86) 0%, rgba(9,11,14,0.45) 50%, rgba(9,11,14,0.92) 100%)',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.06]"
      >
        <AyMarkSvg className="w-[440px] max-w-[78vw] h-auto" accent={false} />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-8 reveal-up">
        <p className="tracking-eyebrow text-xs font-semibold tracking-[0.26em] text-[#7DA0FF] uppercase">
          {content.eyebrow}
        </p>
        <h2 className="mt-5 font-display text-[clamp(2.6rem,6.4vw,5.4rem)] font-extrabold leading-[1.02] text-[#F2EFE9]">
          {content.headline}
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#F2EFE9]/82 sm:text-lg">
          {content.subcopy}
        </p>
      </div>
    </section>
  );
}
