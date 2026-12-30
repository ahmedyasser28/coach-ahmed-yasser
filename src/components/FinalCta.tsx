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
    <section className="relative overflow-hidden border-t border-white/10 bg-[#090B0E] py-28 sm:py-36">
      {/* Sculptural 3D AY Emblem focal backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-42"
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
            'radial-gradient(circle at 50% 50%, rgba(52,93,223,0.14) 0%, rgba(9,11,14,0.88) 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8 reveal-up">
        <p className="tracking-eyebrow text-xs font-semibold tracking-[0.26em] text-[#4F77F5] uppercase">
          {content.eyebrow}
        </p>
        <h2 className="mt-5 font-display text-[clamp(2.8rem,6.8vw,5.8rem)] font-extrabold leading-[0.94] text-[#EEECE6] uppercase">
          {content.headline}
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#929BA5] sm:text-lg">
          {content.subcopy}
        </p>

        <div className="mt-10 flex flex-col items-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center gap-3 bg-[#345DDF] px-9 text-base font-semibold text-white transition-colors hover:bg-[#446cf0]"
          >
            <MessageCircle className="h-5 w-5" />
            <span>{content.cta}</span>
            <ArrowIcon className="h-4 w-4" />
          </a>

          <p className="text-xs font-medium text-[#929BA5]" dir="ltr">
            {content.phoneHint}:{' '}
            <span className="text-[#EEECE6]/90">
              {SITE_CONFIG.whatsapp.internationalDisplay}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
