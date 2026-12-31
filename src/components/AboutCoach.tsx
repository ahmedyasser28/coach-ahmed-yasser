import { ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';

interface AboutCoachProps {
  locale: Locale;
  content: SiteContent['about'];
}

/**
 * Chapter 05 — Meet Coach Ahmed (Warm Editorial Stone Surface)
 * Features the alternate professionally produced editorial campaign portrait (IMG_3972)
 * paired with the supporting studio portrait (IMG_7156), monumental "04" numeral, and factual story.
 */
export function AboutCoach({ locale, content }: AboutCoachProps) {
  const isAr = locale === 'ar';

  return (
    <section
      id="about"
      className="relative bg-[#E6E2D9] text-[#0C0F14] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Photographic Editorial Composition (Never Mirrored in RTL) */}
          <div className="lg:col-span-6" dir="ltr">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-[#0C0F14]/15 bg-[#090B0E] shadow-[0_28px_70px_rgba(9,11,14,0.2)]">
                <picture>
                  <source
                    media="(min-width: 768px)"
                    srcSet="/generated/photos/about-editorial-desktop.webp"
                    type="image/webp"
                  />
                  <img
                    src="/generated/photos/about-editorial-mobile.webp"
                    alt={content.primaryPhotoAlt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/4.2] w-full object-cover object-[50%_18%]"
                  />
                </picture>
              </div>

              {/* Secondary Supporting Studio Portrait Inset */}
              <div className="hidden sm:block absolute -bottom-8 -right-6 w-40 md:w-48 overflow-hidden rounded-xl border-4 border-[#E6E2D9] bg-[#090B0E] shadow-[0_18px_40px_rgba(9,11,14,0.28)]">
                <img
                  src="/generated/photos/coaching-portrait-desktop.webp"
                  alt={content.secondaryPhotoAlt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-6 lg:ps-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#345DDF]" />
              <p className="text-[11px] font-bold uppercase tracking-editorial text-[#345DDF]">
                {content.eyebrow}
              </p>
            </div>

            <h2
              className={`mt-4 font-display font-extrabold text-[#0C0F14] ${
                isAr
                  ? 'text-3xl sm:text-5xl'
                  : 'text-3xl sm:text-5xl leading-[1.0] tracking-[-0.03em]'
              }`}
            >
              {content.headline}
            </h2>

            <p className="mt-6 text-lg sm:text-xl font-semibold leading-snug text-[#0C0F14]">
              {content.lead}
            </p>

            <div className="mt-5 space-y-4 text-[15px] sm:text-base leading-relaxed text-[#0C0F14]/76">
              {content.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {/* Clean Architectural Fact Strip */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-[#0C0F14]/15 py-6">
              {content.facts.map((fact) => (
                <div key={fact.label} className="min-w-0">
                  <p className="font-display text-lg sm:text-xl xl:text-2xl font-extrabold text-[#0C0F14] truncate">
                    {fact.value}
                  </p>
                  <p className="mt-1 text-xs sm:text-[13px] font-medium text-[#0C0F14]/65">
                    {fact.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href={buildWhatsAppUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-flagship h-13 rounded-full bg-[#0C0F14] px-7 text-sm font-bold text-[#EEECE6] hover:bg-[#345DDF] hover:text-white"
              >
                <span>{content.cta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
