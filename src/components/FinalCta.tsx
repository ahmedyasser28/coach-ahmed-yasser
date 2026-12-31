import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';
import { AyEmblem3D } from '@/components/brand/AyEmblem3D';

interface FinalCtaProps {
  locale: Locale;
  content: SiteContent['finalCta'];
}

/**
 * Chapter 08 — Final Campaign Conversion
 * Monumental dark architectural finale featuring the interactive 3D brushed titanium AY sculpture,
 * concise persuasive headline, and direct WhatsApp conversion action.
 */
export function FinalCta({ locale, content }: FinalCtaProps) {
  const isAr = locale === 'ar';

  return (
    <section className="relative overflow-hidden bg-[#090B0E] py-24 sm:py-32 lg:py-36 text-[#EEECE6]">
      {/* Subtle static 3D studio render ambient texture behind the live 3D sculpture */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src="/generated/3d/ay-monogram-macro.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover opacity-18 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090B0E] via-[#090B0E]/75 to-[#090B0E]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 rounded-3xl border border-white/14 bg-[#0D121B]/85 p-8 sm:p-12 lg:grid-cols-12 lg:p-16 backdrop-blur-xl shadow-[0_32px_90px_rgba(0,0,0,0.65)]">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-editorial text-[#5B82FF]">
              {content.eyebrow}
            </p>
            <h2
              className={`mt-4 font-display font-extrabold text-[#EEECE6] ${
                isAr
                  ? 'text-3xl sm:text-5xl lg:text-[3.5rem]'
                  : 'text-4xl sm:text-6xl lg:text-[4.6rem] leading-[0.92] tracking-[-0.015em] uppercase'
              }`}
            >
              {content.headline}
            </h2>
            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#929BA5]">
              {content.subcopy}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-flagship h-14 rounded-full bg-[#345DDF] px-8 text-[15px] font-bold text-white shadow-[0_16px_44px_rgba(52,93,223,0.42)] hover:bg-[#EEECE6] hover:text-[#090B0E]"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                <span>{content.cta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <div className="flex flex-col text-xs text-[#929BA5]" dir="ltr">
                <span className="uppercase tracking-widest text-[10px] text-[#5B82FF]">
                  {content.phoneHint}
                </span>
                <span className="font-mono text-sm font-semibold text-[#EEECE6]">
                  {SITE_CONFIG.whatsapp.internationalDisplay}
                </span>
              </div>
            </div>
          </div>

          {/* Interactive 3D Brushed Titanium AY Sculpture */}
          <div className="lg:col-span-5">
            <div className="relative h-64 sm:h-72 lg:h-80 w-full">
              <AyEmblem3D className="h-full w-full" interactive scale={1.15} particles />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
