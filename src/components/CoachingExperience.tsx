import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { buildWhatsAppUrl, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';
import { CinematicVideo } from '@/components/CinematicVideo';

interface CoachingExperienceProps {
  locale: Locale;
  content: SiteContent['experience'];
}

/**
 * Chapter 03 — The Coaching Experience (Refined Light Editorial Bone White Surface)
 * Dramatic visual contrast against Obsidian chapters.
 * Combines Film C (3D Coaching System Visualization) with an interactive 4-stage coaching dossier.
 */
export function CoachingExperience({ locale, content }: CoachingExperienceProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = content.steps[activeIndex] ?? content.steps[0];
  const isAr = locale === 'ar';

  return (
    <section
      id="coaching"
      className="relative bg-[#EEECE6] text-[#0C0F14] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Chapter Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-[#0C0F14]/14 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-editorial text-[#345DDF]">
              {content.eyebrow}
            </p>
            <h2
              className={`mt-3 font-display font-extrabold text-[#0C0F14] ${
                isAr
                  ? 'text-3xl sm:text-5xl lg:text-[3.4rem]'
                  : 'text-4xl sm:text-6xl lg:text-[4.4rem] leading-[0.92] tracking-[-0.015em] uppercase'
              }`}
            >
              {content.headline}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base sm:text-lg leading-relaxed text-[#0C0F14]/75">
              {content.intro}
            </p>
          </div>
        </div>

        {/* Main Editorial Split: Left 4-Stage Interactive Dossier | Right 3D System Film + Live Blueprint */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left Column — Interactive 4-Pillar Editorial List (No generic icon card grid) */}
          <div className="lg:col-span-6 flex flex-col">
            {content.steps.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-expanded={isActive}
                  className={`group w-full text-start border-b border-[#0C0F14]/14 py-6 transition-all duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4 sm:gap-5">
                      <span
                        className={`font-mono text-xs sm:text-sm font-bold transition-colors ${
                          isActive ? 'text-[#345DDF]' : 'text-[#0C0F14]/45'
                        }`}
                      >
                        {step.num}
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0C0F14]">
                        {step.title}
                      </h3>
                    </div>
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full transition-all duration-300 ${
                        isActive ? 'bg-[#345DDF] scale-125' : 'bg-[#0C0F14]/20'
                      }`}
                    />
                  </div>

                  {isActive && (
                    <div className="mt-4 ps-8 sm:ps-10 space-y-2.5">
                      <p className="text-sm font-medium text-[#0C0F14]/55 line-through decoration-[#0C0F14]/25">
                        {step.problem}
                      </p>
                      <p className="text-[15px] sm:text-base leading-relaxed text-[#0C0F14]/88">
                        {step.solution}
                      </p>
                    </div>
                  )}
                </button>
              );
            })}

            <div className="mt-8 flex flex-wrap items-center gap-4">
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

          {/* Right Column — 3D Coaching System Film + Active Structured Artifact */}
          <div className="lg:col-span-6 space-y-6">
            {/* Film C: 3D Perspective Coaching System Visualization */}
            <div className="overflow-hidden rounded-2xl border border-[#0C0F14]/15 bg-[#090B0E] shadow-[0_24px_60px_rgba(9,11,14,0.16)]">
              <div className="aspect-[16/9] w-full overflow-hidden">
                <CinematicVideo
                  webmSrc="/generated/videos/coaching-system.webm"
                  posterSrc="/generated/videos/coaching-system-poster.webp"
                  alt={
                    isAr
                      ? 'عرض ثلاثي الأبعاد لنظام الأونلاين كوتشينج والتدريب والتغذية والمتابعة'
                      : '3D visualization of the personalized online coaching system'
                  }
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Active Stage Structured Blueprint Preview */}
              <div className="border-t border-white/10 bg-[#0D121B] p-6 sm:p-7 text-[#EEECE6]">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                  <div>
                    <span className="inline-block rounded-full bg-[#345DDF]/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#7EA3FF]">
                      {activeStep.previewBadge}
                    </span>
                    <h4 className="mt-2 font-display text-lg sm:text-xl font-bold text-[#EEECE6]">
                      {activeStep.previewTitle}
                    </h4>
                  </div>
                  <span className="font-mono text-xs text-[#929BA5]">
                    {activeStep.num} / 04
                  </span>
                </div>

                <div className="mt-4 divide-y divide-white/8">
                  {activeStep.previewRows.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-3.5"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#EEECE6]">
                          {row.label}
                        </p>
                        <p className="text-xs sm:text-[13px] text-[#929BA5]">
                          {row.detail}
                        </p>
                      </div>
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#5B82FF]/35 bg-[#345DDF]/15 px-3 py-1 text-[11px] font-semibold text-[#9BB7FF]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#5B82FF]" />
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#0C0F14]/60">
              {content.illustrativeNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
