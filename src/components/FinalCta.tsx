import { ArrowUpLeft, ArrowUpRight, MessageCircle } from 'lucide-react';
import { AyEmblem3D } from '@/components/brand/AyEmblem3D';
import { buildWhatsAppUrl, SITE_CONFIG, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';

interface FinalCtaProps {
  locale: Locale;
  content: SiteContent['finalCta'];
}

export function FinalCta({ locale, content }: FinalCtaProps) {
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;
  const whatsappUrl = buildWhatsAppUrl(locale);

  return (
    <section className="relative overflow-hidden bg-[#090B0E] text-[#F2EFE9] py-28 sm:py-40">
      {/* Integrated 3D Brushed-Titanium AY Sculpture Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-45"
      >
        <div className="h-[380px] w-[480px] sm:h-[460px] sm:w-[620px]">
          <AyEmblem3D
            className="h-full w-full"
            interactive
            scale={1.08}
            cobaltIntensity={1.5}
            particles
          />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(52,93,223,0.12) 0%, rgba(9,11,14,0.88) 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8 reveal-up">
        <p className="tracking-eyebrow text-xs font-semibold tracking-[0.26em] text-[#7DA0FF] uppercase">
          {content.eyebrow}
        </p>
        <h2 className="mt-5 font-display text-[clamp(2.5rem,6.2vw,5.2rem)] font-extrabold leading-[1.0] text-[#F2EFE9]">
          {content.headline}
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#9CA5B0] sm:text-lg">
          {content.subcopy}
        </p>

        <div className="mt-10 flex flex-col items-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center gap-3 bg-[#F2EFE9] px-9 text-base font-bold text-[#090B0E] transition-colors hover:bg-[#345DDF] hover:text-white"
          >
            <MessageCircle className="h-5 w-5" />
            <span>{content.cta}</span>
            <ArrowIcon className="h-4 w-4" />
          </a>

          <p className="text-xs font-medium text-[#9CA5B0]" dir="ltr">
            {content.phoneHint}:{' '}
            <span className="text-[#F2EFE9]/90">
              {SITE_CONFIG.whatsapp.internationalDisplay}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
