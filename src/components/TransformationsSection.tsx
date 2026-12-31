import { useState } from 'react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { buildWhatsAppUrl, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';
import { TRANSFORMATIONS, type TransformationItem } from '@/data/transformations';

interface TransformationsSectionProps {
  locale: Locale;
  content: SiteContent['transformations'];
}

/**
 * Chapter 04 — Real Client Transformations Exhibition
 * - Both BEFORE and AFTER photographs are simultaneously visible side-by-side at large,
 *   clear, uncropped scale right within the page flow (no dark overlays, no mandatory lightboxes).
 * - Preserves 100% genuine client photographs and factual source badges.
 * - Optional original-sheet inspection modal for visitors who want to inspect the full collage.
 */
function TransformationPairCard({
  item,
  locale,
  content,
  featured = false,
  onInspect,
}: {
  item: TransformationItem;
  locale: Locale;
  content: SiteContent['transformations'];
  featured?: boolean;
  onInspect: (item: TransformationItem) => void;
}) {
  const [pose, setPose] = useState<'front' | 'back'>('front');
  const hasBack = Boolean(item.backBeforeImg && item.backAfterImg);
  const beforeSrc = pose === 'back' && item.backBeforeImg ? item.backBeforeImg : item.beforeImg;
  const afterSrc = pose === 'back' && item.backAfterImg ? item.backAfterImg : item.afterImg;
  const meta = item.meta[locale];

  return (
    <article
      className={`overflow-hidden rounded-2xl border border-white/12 bg-[#10151E] transition-colors hover:border-white/24 ${
        featured ? 'lg:col-span-2' : ''
      }`}
    >
      {/* Top Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#EEECE6]">
            {meta.title}
          </h3>
          {meta.sourceBadge && (
            <span className="rounded-full border border-[#5B82FF]/40 bg-[#345DDF]/18 px-3 py-1 font-mono text-[11px] font-semibold text-[#A5BFFF]">
              {meta.sourceBadge}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {hasBack && (
            <div className="inline-flex rounded-full border border-white/14 bg-white/[0.04] p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setPose('front')}
                className={`rounded-full px-3 py-1 font-semibold transition-colors ${
                  pose === 'front'
                    ? 'bg-[#EEECE6] text-[#090B0E]'
                    : 'text-[#929BA5] hover:text-white'
                }`}
              >
                {content.frontView}
              </button>
              <button
                type="button"
                onClick={() => setPose('back')}
                className={`rounded-full px-3 py-1 font-semibold transition-colors ${
                  pose === 'back'
                    ? 'bg-[#EEECE6] text-[#090B0E]'
                    : 'text-[#929BA5] hover:text-white'
                }`}
              >
                {content.backView}
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => onInspect(item)}
            aria-label={`${content.viewOriginal}: ${meta.title}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/14 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#EEECE6]/85 transition-colors hover:border-[#5B82FF]/60 hover:text-white"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{content.viewOriginal}</span>
          </button>
        </div>
      </div>

      {/* Simultaneous Side-by-Side Uncropped Before & After Gallery */}
      <div
        dir="ltr"
        className="grid grid-cols-2 gap-px bg-white/10"
      >
        {/* BEFORE */}
        <figure className="relative bg-[#0B0F16]">
          <div className="flex items-center justify-between border-b border-white/8 bg-[#0E131C] px-3.5 py-2">
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#929BA5]">
              {content.beforeLabel}
            </span>
          </div>
          <div
            className={`w-full overflow-hidden bg-[#0A0D13] ${
              featured ? 'aspect-[4/4.6] sm:aspect-[4/4.2]' : 'aspect-[3/3.9]'
            }`}
          >
            <img
              src={beforeSrc}
              alt={`${meta.title} — ${content.beforeLabel}`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain bg-[#0A0D13]"
            />
          </div>
        </figure>

        {/* AFTER */}
        <figure className="relative bg-[#0B0F16]">
          <div className="flex items-center justify-between border-b border-white/8 bg-[#111A2B] px-3.5 py-2">
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#7EA3FF]">
              {content.afterLabel}
            </span>
          </div>
          <div
            className={`w-full overflow-hidden bg-[#0A0D13] ${
              featured ? 'aspect-[4/4.6] sm:aspect-[4/4.2]' : 'aspect-[3/3.9]'
            }`}
          >
            <img
              src={afterSrc}
              alt={`${meta.title} — ${content.afterLabel}`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain bg-[#0A0D13]"
            />
          </div>
        </figure>
      </div>

      {/* Caption */}
      <div className="px-5 py-4 sm:px-6">
        <p className="text-xs sm:text-sm leading-relaxed text-[#929BA5]">
          {meta.caption}
        </p>
      </div>
    </article>
  );
}

export function TransformationsSection({ locale, content }: TransformationsSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const [modalItem, setModalItem] = useState<TransformationItem | null>(null);
  const isAr = locale === 'ar';

  const visibleItems = showAll ? TRANSFORMATIONS : TRANSFORMATIONS.slice(0, 4);

  return (
    <section
      id="transformations"
      className="relative bg-[#090B0E] py-20 sm:py-28 lg:py-32 text-[#EEECE6]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-white/12 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-editorial text-[#5B82FF]">
              {content.eyebrow}
            </p>
            <h2
              className={`mt-3 font-display font-extrabold text-[#EEECE6] ${
                isAr
                  ? 'text-3xl sm:text-5xl lg:text-[3.5rem]'
                  : 'text-3xl sm:text-5xl lg:text-[3.6rem] leading-[0.98] tracking-[-0.03em]'
              }`}
            >
              {content.headline}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#929BA5]">
              {content.intro}
            </p>
          </div>
        </div>

        {/* Exhibition Grid: Large simultaneous side-by-side pairs */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {visibleItems.map((item, idx) => (
            <TransformationPairCard
              key={item.id}
              item={item}
              locale={locale}
              content={content}
              featured={idx === 0}
              onInspect={setModalItem}
            />
          ))}
        </div>

        {/* Toggle Remaining Archive Pairs */}
        {TRANSFORMATIONS.length > 4 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-7 text-sm font-semibold text-[#EEECE6] transition-colors hover:border-[#5B82FF] hover:bg-white/[0.08]"
            >
              {showAll
                ? isAr
                  ? 'عرض أقل'
                  : 'Show Fewer Transformations'
                : isAr
                ? `عرض كل النتائج (${TRANSFORMATIONS.length})`
                : `View All ${TRANSFORMATIONS.length} Transformations`}
            </button>
          </div>
        )}

        {/* Source Integrity Note + Conversion Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/12 bg-[#101621] p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-xl">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#EEECE6]">
              {content.ctaHeading}
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#929BA5]">
              {content.sourceNote}
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-flagship shrink-0 h-13 rounded-full bg-[#EEECE6] px-7 text-sm font-bold text-[#090B0E] hover:bg-[#345DDF] hover:text-white"
          >
            <span>{content.cta}</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Optional Full Original Inspection Modal */}
      {modalItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modalItem.meta[locale].title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090B0E]/92 p-4 backdrop-blur-xl"
          onClick={() => setModalItem(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-white/16 bg-[#0F141D]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <span className="font-display text-base font-bold text-[#EEECE6]">
                {modalItem.meta[locale].title}
              </span>
              <button
                type="button"
                onClick={() => setModalItem(null)}
                aria-label={content.closeModal}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/16 text-[#EEECE6] hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex max-h-[82vh] items-center justify-center bg-[#090B0E] p-4">
              <img
                src={modalItem.fullImg}
                alt={modalItem.meta[locale].title}
                className="max-h-[76vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
