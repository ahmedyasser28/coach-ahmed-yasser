import { useEffect, useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, ChevronDown, Maximize2, X } from 'lucide-react';
import { TRANSFORMATIONS, type TransformationItem } from '@/data/transformations';
import { buildWhatsAppUrl, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';

interface TransformationsSectionProps {
  locale: Locale;
  content: SiteContent['transformations'];
}

/**
 * Large, direct side-by-side Before & After showcase plates visible right
 * inside the normal page flow — zero cropping, zero dark overlays blocking
 * the client's physique, no lightbox required to see the real transformation.
 */
export function TransformationsSection({
  locale,
  content,
}: TransformationsSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<TransformationItem | null>(null);
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;
  const whatsappUrl = buildWhatsAppUrl(locale);

  const visibleItems = showAll ? TRANSFORMATIONS : TRANSFORMATIONS.slice(0, 4);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxItem]);

  return (
    <section
      id="transformations"
      className="relative border-t border-white/10 bg-[#07090C] py-24 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-white/12 pb-14 lg:grid-cols-12 lg:items-end reveal-up">
          <div className="lg:col-span-8">
            <div className="mb-5 flex items-center gap-4">
              <span className="h-[2px] w-10 bg-[#345DDF]" aria-hidden="true" />
              <p className="tracking-eyebrow text-xs font-semibold tracking-[0.26em] text-[#929BA5] uppercase">
                {content.eyebrow}
              </p>
            </div>
            <h2 className="font-display text-[clamp(2.6rem,6vw,5.4rem)] font-extrabold leading-[0.92] text-[#EEECE6] uppercase">
              {content.headline}
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-base leading-relaxed text-[#929BA5]">
              {content.sourceNote}
            </p>
          </div>
        </div>

        {/* Large Direct Side-by-Side Before & After Stories */}
        <div className="mt-16 space-y-24">
          {visibleItems.map((item, idx) => {
            const meta = item.meta[locale];
            const indexNum = String(idx + 1).padStart(2, '0');
            return (
              <article
                key={item.id}
                className="grid grid-cols-1 gap-8 border-b border-white/10 pb-20 lg:grid-cols-12 lg:items-center lg:gap-12 reveal-up"
              >
                {/* Story Info Column */}
                <div
                  className={`lg:col-span-4 ${
                    idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <span className="font-display text-lg font-bold text-[#4F77F5]">
                    {indexNum} / 0{TRANSFORMATIONS.length}
                  </span>

                  {meta.sourceBadge && (
                    <p className="mt-4 text-xs font-semibold tracking-[0.18em] text-[#EEECE6]/85 uppercase tracking-eyebrow">
                      {meta.sourceBadge}
                    </p>
                  )}

                  <h3 className="mt-2 font-display text-3xl font-extrabold text-[#EEECE6] sm:text-4xl uppercase">
                    {meta.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-[#929BA5]">
                    {meta.caption}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      className="inline-flex h-11 items-center gap-2 border border-white/20 px-4 text-xs font-semibold text-[#EEECE6] transition-colors hover:border-[#345DDF] hover:bg-white/5 cursor-pointer"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span>{content.viewOriginal}</span>
                    </button>
                  </div>
                </div>

                {/* Large Side-by-Side Uncropped Before / After Pair */}
                <div
                  className={`lg:col-span-8 ${
                    idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
                  }`}
                  dir="ltr"
                >
                  <div className="grid grid-cols-2 gap-3 sm:gap-5">
                    {/* BEFORE */}
                    <figure className="flex flex-col">
                      <figcaption className="mb-2.5 flex items-center justify-between text-[11px] font-semibold tracking-[0.22em] text-[#929BA5] uppercase">
                        <span>{content.beforeLabel}</span>
                      </figcaption>
                      <div className="overflow-hidden bg-[#0F141B] rounded-[2px]">
                        <img
                          src={item.beforeImg}
                          alt={`${meta.title} — ${content.beforeLabel}`}
                          loading="lazy"
                          className="aspect-[4/5] w-full object-cover object-top"
                        />
                      </div>
                    </figure>

                    {/* AFTER */}
                    <figure className="flex flex-col">
                      <figcaption className="mb-2.5 flex items-center justify-between text-[11px] font-semibold tracking-[0.22em] text-[#4F77F5] uppercase">
                        <span>{content.afterLabel}</span>
                      </figcaption>
                      <div className="overflow-hidden bg-[#0F141B] ring-1 ring-[#345DDF]/35 rounded-[2px]">
                        <img
                          src={item.afterImg}
                          alt={`${meta.title} — ${content.afterLabel}`}
                          loading="lazy"
                          className="aspect-[4/5] w-full object-cover object-top"
                        />
                      </div>
                    </figure>
                  </div>

                  {/* Optional Back View pair displayed right below on quad transformations */}
                  {item.backBeforeImg && item.backAfterImg && (
                    <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5">
                      <figure className="flex flex-col">
                        <figcaption className="mb-2 text-[10px] font-semibold tracking-[0.2em] text-[#929BA5]/80 uppercase">
                          {content.backView} · {content.beforeLabel}
                        </figcaption>
                        <div className="overflow-hidden bg-[#0F141B] rounded-[2px]">
                          <img
                            src={item.backBeforeImg}
                            alt={`${meta.title} — ${content.backView} ${content.beforeLabel}`}
                            loading="lazy"
                            className="aspect-[4/5] w-full object-cover object-top"
                          />
                        </div>
                      </figure>
                      <figure className="flex flex-col">
                        <figcaption className="mb-2 text-[10px] font-semibold tracking-[0.2em] text-[#4F77F5]/90 uppercase">
                          {content.backView} · {content.afterLabel}
                        </figcaption>
                        <div className="overflow-hidden bg-[#0F141B] ring-1 ring-[#345DDF]/35 rounded-[2px]">
                          <img
                            src={item.backAfterImg}
                            alt={`${meta.title} — ${content.backView} ${content.afterLabel}`}
                            loading="lazy"
                            className="aspect-[4/5] w-full object-cover object-top"
                          />
                        </div>
                      </figure>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Show More / Less + Contextual WhatsApp Conversion */}
        <div className="mt-16 flex flex-col items-center gap-8 text-center">
          {TRANSFORMATIONS.length > 4 && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex h-12 items-center gap-2 border border-white/25 px-7 text-sm font-semibold text-[#EEECE6] transition-colors hover:border-[#345DDF] hover:bg-white/5 cursor-pointer"
            >
              <span>
                {showAll
                  ? locale === 'ar'
                    ? 'عرض عدد أقل'
                    : 'Show Fewer Results'
                  : locale === 'ar'
                  ? `عرض جميع التحولات (${TRANSFORMATIONS.length})`
                  : `View All ${TRANSFORMATIONS.length} Transformations`}
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  showAll ? 'rotate-180' : ''
                }`}
              />
            </button>
          )}

          <div className="border-t border-white/10 pt-10 w-full max-w-2xl">
            <p className="font-display text-2xl font-bold text-[#EEECE6] sm:text-3xl uppercase">
              {content.ctaHeading}
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-14 items-center gap-3 bg-[#345DDF] px-8 text-sm font-semibold text-white transition-colors hover:bg-[#446cf0]"
            >
              <span>{content.cta}</span>
              <ArrowIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Optional Full-Source Lightbox Enhancement */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.meta[locale].title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090B0E]/95 p-4 sm:p-8 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] max-w-4xl w-full overflow-hidden border border-white/15 bg-[#0F141B]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <span className="text-sm font-semibold text-[#EEECE6]">
                {lightboxItem.meta[locale].title}
              </span>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label={content.closeModal}
                className="inline-flex h-8 w-8 items-center justify-center border border-white/20 text-[#EEECE6] hover:border-[#345DDF] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center justify-center bg-[#090B0E] p-3">
              <img
                src={lightboxItem.fullImg}
                alt={lightboxItem.meta[locale].title}
                className="max-h-[80vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
