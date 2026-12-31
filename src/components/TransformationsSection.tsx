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
 * Warm Stone Architectural Exhibition (#E6E1D7):
 * Large, sharp, uncropped side-by-side Before & After photographs displayed
 * directly in the page flow using source-aware natural aspect ratios
 * (object-contain, zero body cropping, zero dark overlays).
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
      className="relative border-t border-[#0D1117]/10 bg-[#E6E1D7] text-[#0D1117] py-24 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-[#0D1117]/12 pb-14 lg:grid-cols-12 lg:items-end reveal-up">
          <div className="lg:col-span-8">
            <div className="mb-5 flex items-center gap-4">
              <span className="h-[2px] w-10 bg-[#345DDF]" aria-hidden="true" />
              <p className="tracking-eyebrow text-xs font-semibold tracking-[0.24em] text-[#525B66] uppercase">
                {content.eyebrow}
              </p>
            </div>
            <h2 className="font-display text-[clamp(2.3rem,5.2vw,4.5rem)] font-extrabold leading-[1.02] text-[#0D1117]">
              {content.headline}
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#525B66]">
              {content.sourceNote}
            </p>
          </div>
        </div>

        {/* Exhibition Plates — Consistent Aligned Grid (no awkward empty alternating gaps) */}
        <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-12">
          {visibleItems.map((item, idx) => {
            const meta = item.meta[locale];
            const indexNum = String(idx + 1).padStart(2, '0');
            return (
              <article
                key={item.id}
                className="flex flex-col border-b border-[#0D1117]/12 pb-12 reveal-up"
              >
                {/* Plate Header */}
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
                  <div className="flex items-baseline gap-3">
                    <span className="tabular-num font-display text-base font-bold text-[#345DDF]">
                      {indexNum}
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#0D1117] sm:text-2xl">
                      {meta.title}
                    </h3>
                  </div>

                  {meta.sourceBadge && (
                    <span className="text-xs font-semibold tracking-wider text-[#345DDF] uppercase tracking-eyebrow">
                      {meta.sourceBadge}
                    </span>
                  )}
                </div>

                {/* Large Simultaneous Before & After Comparison (Zero Dark Overlays, Zero Cropping) */}
                <div
                  className="grid grid-cols-2 gap-3 sm:gap-4"
                  dir="ltr"
                >
                  <figure className="flex flex-col">
                    <figcaption className="mb-2 text-[11px] font-semibold tracking-[0.2em] text-[#525B66] uppercase">
                      {content.beforeLabel}
                    </figcaption>
                    <div className="flex items-center justify-center bg-[#D9D3C7] overflow-hidden">
                      <img
                        src={item.beforeImg}
                        alt={`${meta.title} — ${content.beforeLabel}`}
                        loading="lazy"
                        className="w-full h-auto max-h-[440px] object-contain"
                      />
                    </div>
                  </figure>

                  <figure className="flex flex-col">
                    <figcaption className="mb-2 text-[11px] font-semibold tracking-[0.2em] text-[#345DDF] uppercase">
                      {content.afterLabel}
                    </figcaption>
                    <div className="flex items-center justify-center bg-[#D9D3C7] ring-1 ring-[#345DDF]/35 overflow-hidden">
                      <img
                        src={item.afterImg}
                        alt={`${meta.title} — ${content.afterLabel}`}
                        loading="lazy"
                        className="w-full h-auto max-h-[440px] object-contain"
                      />
                    </div>
                  </figure>
                </div>

                {/* Optional Back View Row */}
                {item.backBeforeImg && item.backAfterImg && (
                  <div className="mt-3 grid grid-cols-2 gap-3 sm:gap-4" dir="ltr">
                    <figure className="flex flex-col">
                      <figcaption className="mb-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#525B66] uppercase">
                        {content.backView} · {content.beforeLabel}
                      </figcaption>
                      <div className="flex items-center justify-center bg-[#D9D3C7] overflow-hidden">
                        <img
                          src={item.backBeforeImg}
                          alt={`${meta.title} — ${content.backView} ${content.beforeLabel}`}
                          loading="lazy"
                          className="w-full h-auto max-h-[320px] object-contain"
                        />
                      </div>
                    </figure>
                    <figure className="flex flex-col">
                      <figcaption className="mb-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#345DDF] uppercase">
                        {content.backView} · {content.afterLabel}
                      </figcaption>
                      <div className="flex items-center justify-center bg-[#D9D3C7] ring-1 ring-[#345DDF]/35 overflow-hidden">
                        <img
                          src={item.backAfterImg}
                          alt={`${meta.title} — ${content.backView} ${content.afterLabel}`}
                          loading="lazy"
                          className="w-full h-auto max-h-[320px] object-contain"
                        />
                      </div>
                    </figure>
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-sm leading-relaxed text-[#525B66] max-w-md">
                    {meta.caption}
                  </p>
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D1117] hover:text-[#345DDF] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>{content.viewOriginal}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Show All + Conversion CTA */}
        <div className="mt-16 flex flex-col items-center gap-8 text-center">
          {TRANSFORMATIONS.length > 4 && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex h-12 items-center gap-2 border border-[#0D1117]/25 px-7 text-sm font-semibold text-[#0D1117] transition-colors hover:border-[#345DDF] hover:bg-[#0D1117]/5 cursor-pointer"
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

          <div className="border-t border-[#0D1117]/12 pt-10 w-full max-w-2xl">
            <p className="font-display text-2xl font-bold text-[#0D1117] sm:text-3xl">
              {content.ctaHeading}
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-14 items-center gap-3 bg-[#090B0E] px-8 text-sm font-bold text-[#F2EFE9] transition-colors hover:bg-[#345DDF] hover:text-white"
            >
              <span>{content.cta}</span>
              <ArrowIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Optional Full-Source Lightbox */}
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
