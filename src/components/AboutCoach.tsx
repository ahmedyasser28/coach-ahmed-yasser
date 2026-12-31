import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';

interface AboutCoachProps {
  locale: Locale;
  content: SiteContent['about'];
}

/**
 * Deep Midnight Chapter (#101722):
 * Asymmetric editorial portrait composition with Ahmed's authentic gym portraits.
 */
export function AboutCoach({ locale, content }: AboutCoachProps) {
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;
  const whatsappUrl = buildWhatsAppUrl(locale);

  return (
    <section
      id="about"
      className="relative bg-[#101722] text-[#F2EFE9] py-24 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Authentic Layered Photography */}
          <div className="relative lg:col-span-6 reveal-up">
            <div className="relative">
              <div className="overflow-hidden bg-[#090B0E] w-[86%]">
                <img
                  src="/images/coach/about-portrait.webp"
                  alt={content.primaryPhotoAlt}
                  width={1150}
                  height={1388}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>

              <div
                className={`absolute -bottom-8 w-[42%] overflow-hidden border border-white/15 bg-[#090B0E] shadow-2xl ${
                  isRtl ? 'left-0' : 'right-0'
                }`}
              >
                <img
                  src="/images/coach/about-back-bw.webp"
                  alt={content.secondaryPhotoAlt}
                  width={1100}
                  height={1061}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-center grayscale contrast-110"
                />
              </div>
            </div>
          </div>

          {/* Editorial Narrative */}
          <div className="lg:col-span-6 pt-8 lg:pt-0 reveal-up">
            <div className="mb-5 flex items-center gap-4">
              <span className="h-[2px] w-10 bg-[#345DDF]" aria-hidden="true" />
              <p className="tracking-eyebrow text-xs font-semibold tracking-[0.24em] text-[#9CA5B0] uppercase">
                {content.eyebrow}
              </p>
            </div>

            <h2 className="font-display text-[clamp(2.2rem,4.6vw,3.9rem)] font-extrabold leading-[1.04] text-[#F2EFE9]">
              {content.headline}
            </h2>

            <p className="mt-6 text-lg font-medium leading-relaxed text-[#F2EFE9]/92">
              {content.lead}
            </p>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#9CA5B0]">
              {content.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-y border-white/12 py-6">
              {content.facts.map((fact) => (
                <div key={fact.label}>
                  <p className="tabular-num font-display text-2xl font-extrabold text-[#F2EFE9] sm:text-3xl">
                    {fact.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[#9CA5B0]">
                    {fact.label}
                  </p>
                </div>
              ))}
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex h-14 items-center gap-3 bg-[#F2EFE9] px-8 text-sm font-bold text-[#090B0E] transition-colors hover:bg-[#345DDF] hover:text-white"
            >
              <span>{content.cta}</span>
              <ArrowIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
