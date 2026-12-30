import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';

interface AboutCoachProps {
  locale: Locale;
  content: SiteContent['about'];
}

export function AboutCoach({ locale, content }: AboutCoachProps) {
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;
  const whatsappUrl = buildWhatsAppUrl(locale);

  return (
    <section
      id="about"
      className="relative border-t border-white/10 bg-[#0B0E13] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Authentic layered photography */}
          <div className="relative lg:col-span-6 reveal-up">
            <div className="relative">
              <div className="overflow-hidden border border-white/10 bg-[#0F141B] w-[86%]">
                <img
                  src="/images/coach/about-portrait.webp"
                  alt={content.primaryPhotoAlt}
                  width={1200}
                  height={1917}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>

              {/* Supporting monochrome detail photo */}
              <div
                className={`absolute -bottom-8 w-[42%] overflow-hidden border border-white/15 bg-[#090B0E] shadow-2xl ${
                  isRtl ? 'left-0' : 'right-0'
                }`}
              >
                <img
                  src="/images/coach/about-back-bw.webp"
                  alt={content.secondaryPhotoAlt}
                  width={900}
                  height={1315}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-center grayscale contrast-110"
                />
              </div>
            </div>
          </div>

          {/* Editorial copy */}
          <div className="lg:col-span-6 pt-6 lg:pt-0 reveal-up">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#345DDF]" aria-hidden="true" />
              <p className="tracking-eyebrow text-xs font-semibold tracking-[0.24em] text-[#929BA5] uppercase">
                {content.eyebrow}
              </p>
            </div>

            <h2 className="font-display text-[clamp(2.3rem,4.8vw,4.1rem)] font-extrabold leading-[0.98] text-[#EEECE6] uppercase">
              {content.headline}
            </h2>

            <p className="mt-6 text-lg font-medium leading-relaxed text-[#EEECE6]/92">
              {content.lead}
            </p>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#929BA5]">
              {content.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {/* Key Facts Row */}
            <div className="mt-10 grid grid-cols-3 gap-6 border-y border-white/10 py-6">
              {content.facts.map((fact) => (
                <div key={fact.label}>
                  <p className="font-display text-2xl font-extrabold text-[#EEECE6] sm:text-3xl">
                    {fact.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[#929BA5]">
                    {fact.label}
                  </p>
                </div>
              ))}
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex h-12 items-center gap-2 border border-white/20 px-6 text-sm font-semibold text-[#EEECE6] transition-colors hover:border-[#345DDF] hover:bg-[#345DDF] hover:text-white"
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
