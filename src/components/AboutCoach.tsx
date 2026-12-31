import { ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';

interface AboutCoachProps {
  locale: Locale;
  content: SiteContent['about'];
}

/**
 * Chapter 05 — Meet Coach Ahmed (Warm Editorial Stone Surface)
 * Curated 3-photograph asymmetric editorial composition:
 * - Primary side-profile athletic campaign portrait (IMG_3972)
 * - Supporting blue sleeveless athletic training portrait (IMG_5479)
 * - Supporting shirtless physique editorial portrait (IMG_7156 — never used as hero)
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
          {/* Left Asymmetric 3-Photo Editorial Composition (Never Mirrored in RTL) */}
          <div className="lg:col-span-6" dir="ltr">
            <div className="grid grid-cols-12 gap-3.5 sm:gap-4 items-end">
              {/* Primary Editorial Campaign Portrait (IMG_3972) */}
              <div className="col-span-12 overflow-hidden rounded-2xl border border-[#0C0F14]/14 bg-[#090B0E] shadow-[0_24px_60px_rgba(9,11,14,0.18)]">
                <img
                  src="/generated/photos/about-editorial-desktop.webp"
                  srcSet="/generated/photos/about-editorial-mobile.webp 1080w, /generated/photos/about-editorial-desktop.webp 2056w"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  alt={content.primaryPhotoAlt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/13] sm:aspect-[16/12] w-full object-cover object-[50%_18%]"
                />
              </div>

              {/* Supporting Blue Sleeveless Athletic Portrait (IMG_5479) */}
              <div className="col-span-7 overflow-hidden rounded-2xl border border-[#0C0F14]/14 bg-[#090B0E] shadow-[0_18px_44px_rgba(9,11,14,0.16)]">
                <img
                  src="/generated/photos/coach-sleeveless-desktop.webp"
                  srcSet="/generated/photos/coach-sleeveless-mobile.webp 900w, /generated/photos/coach-sleeveless-desktop.webp 1600w"
                  sizes="(max-width: 1024px) 58vw, 28vw"
                  alt={
                    isAr
                      ? 'كوتش أحمد ياسر بتوب تدريب أزرق بدون أكمام'
                      : 'Coach Ahmed Yasser in a blue sleeveless training top'
                  }
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/4.3] w-full object-cover object-[50%_20%]"
                />
              </div>

              {/* Supporting Shirtless Physique Editorial Portrait (IMG_7156 — supporting only) */}
              <div className="col-span-5 overflow-hidden rounded-2xl border border-[#0C0F14]/14 bg-[#090B0E] shadow-[0_18px_44px_rgba(9,11,14,0.16)]">
                <img
                  src="/generated/photos/coaching-portrait-desktop.webp"
                  alt={content.secondaryPhotoAlt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/4.5] w-full object-cover object-top"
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
                  : 'text-4xl sm:text-6xl leading-[0.94] tracking-[-0.015em] uppercase'
              }`}
            >
              {content.headline}
            </h2>

            <p className="mt-6 text-lg sm:text-xl font-semibold leading-snug text-[#0C0F14]">
              {content.lead}
            </p>

            <div className="mt-5 space-y-4 text-[15px] sm:text-base leading-relaxed text-[#0C0F14]/78">
              {content.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {/* Clean Architectural Fact Strip */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-[#0C0F14]/15 py-6">
              {content.facts.map((fact) => (
                <div key={fact.label} className="min-w-0">
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#0C0F14] uppercase">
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
