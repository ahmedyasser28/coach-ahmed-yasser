import { useEffect, useRef, useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, Check } from 'lucide-react';
import { buildWhatsAppUrl, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';

interface CoachingExperienceProps {
  locale: Locale;
  content: SiteContent['experience'];
}

/**
 * Light Editorial Bone-White Chapter (#F2EFE9):
 * Implements scroll-driven scrollytelling (design-system & scroll-experience skills) —
 * a sticky illustrative coaching workspace updates cleanly as the visitor scrolls
 * through each remote coaching step, while remaining interactive on click/tap.
 */
export function CoachingExperience({ locale, content }: CoachingExperienceProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const stepRefs = useRef<Array<HTMLElement | null>>([]);
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;
  const whatsappUrl = buildWhatsAppUrl(locale);

  useEffect(() => {
    const els = stepRefs.current.filter(Boolean) as HTMLElement[];
    if (els.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-step-idx'));
            if (!Number.isNaN(idx)) setActiveIdx(idx);
          }
        }
      },
      { rootMargin: '-42% 0px -42% 0px', threshold: 0 }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const current = content.steps[activeIdx] ?? content.steps[0];

  return (
    <section
      id="coaching"
      className="relative bg-[#F2EFE9] text-[#0D1117] py-24 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-[#0D1117]/12 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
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
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#525B66] sm:text-lg">
              {content.intro}
            </p>
          </div>
        </div>

        {/* Scrollytelling Two-Column Layout */}
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Scrolling Narrative Steps */}
          <div className="lg:col-span-6 space-y-6 lg:space-y-12">
            {content.steps.map((step, idx) => {
              const isActive = idx === activeIdx;
              return (
                <article
                  key={step.id}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  data-step-idx={idx}
                  onClick={() => setActiveIdx(idx)}
                  className={`cursor-pointer border-t pt-8 pb-8 transition-all duration-300 ${
                    isActive
                      ? 'border-[#345DDF] opacity-100'
                      : 'border-[#0D1117]/15 opacity-55 hover:opacity-85'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="tabular-num font-display text-lg font-bold text-[#345DDF]">
                      {step.num}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-[#0D1117] sm:text-3xl">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm font-medium text-[#525B66]">
                    {step.problem}
                  </p>
                  <p className="mt-2.5 text-base leading-relaxed text-[#0D1117]/90">
                    {step.solution}
                  </p>
                </article>
              );
            })}

            <div className="pt-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center gap-3 bg-[#090B0E] px-8 text-sm font-bold text-[#F2EFE9] transition-colors hover:bg-[#345DDF] hover:text-white"
              >
                <span>{content.cta}</span>
                <ArrowIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Sticky Pure-Function Illustrative Remote Coaching Preview */}
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-28">
              <div className="overflow-hidden border border-[#0D1117]/12 bg-[#101722] text-[#F2EFE9] shadow-2xl">
                {/* Top Illustrative Workspace Header */}
                <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 sm:px-8">
                  <span className="text-xs font-semibold tracking-[0.16em] text-[#4F77F5] uppercase tracking-eyebrow">
                    {current.previewBadge}
                  </span>
                  <span className="tabular-num text-xs font-medium text-[#9CA5B0]">
                    {current.num} / 04
                  </span>
                </div>

                {/* Dynamic Preview Content driven by active scroll step */}
                <div className="p-6 sm:p-8">
                  <h4 className="font-display text-2xl font-bold text-[#F2EFE9] sm:text-3xl">
                    {current.previewTitle}
                  </h4>

                  <div className="mt-7 divide-y divide-white/10 border-y border-white/10">
                    {current.previewRows.map((row) => (
                      <div
                        key={row.label}
                        className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#F2EFE9]">
                            {row.label}
                          </p>
                          <p className="mt-0.5 text-xs text-[#9CA5B0]">
                            {row.detail}
                          </p>
                        </div>
                        <span className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-[#4F77F5]">
                          <Check className="h-3.5 w-3.5" />
                          {row.status}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Supporting Coach Photography Integrated Cleanly */}
                  <div className="mt-7 grid grid-cols-12 items-center gap-4">
                    <div className="col-span-4 overflow-hidden bg-[#090B0E]">
                      <img
                        src="/images/coach/coach-brick-stance.webp"
                        alt={
                          locale === 'ar'
                            ? 'كوتش أحمد ياسر'
                            : 'Coach Ahmed Yasser'
                        }
                        loading="lazy"
                        className="aspect-[4/5] w-full object-cover object-top"
                      />
                    </div>
                    <div className="col-span-8">
                      <p className="text-xs leading-relaxed text-[#9CA5B0]">
                        {content.illustrativeNote}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
