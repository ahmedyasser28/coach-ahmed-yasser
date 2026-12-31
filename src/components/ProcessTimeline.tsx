import { ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';
import { CinematicVideo } from '@/components/CinematicVideo';

interface ProcessTimelineProps {
  locale: Locale;
  content: SiteContent['process'];
}

/**
 * Chapter 06 — The Coaching Journey
 * Integrates Film B (athletic-momentum.webm, 1080p looping 3D titanium portal tunnel)
 * as the atmospheric architectural stage behind a connected 4-step editorial rail.
 */
export function ProcessTimeline({ locale, content }: ProcessTimelineProps) {
  const isAr = locale === 'ar';

  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[#080B10] py-24 sm:py-32 text-[#EEECE6]"
    >
      {/* Film B: 1080p 3D Brushed Titanium Athletic Momentum Loop */}
      <div aria-hidden="true" className="absolute inset-0">
        <CinematicVideo
          webmSrc="/generated/videos/athletic-momentum.webm"
          posterSrc="/generated/videos/athletic-momentum-poster.webp"
          alt="3D architectural titanium momentum film"
          className="h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080B10] via-[#080B10]/55 to-[#080B10]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-white/14 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-editorial text-[#5B82FF]">
              {content.eyebrow}
            </p>
            <h2
              className={`mt-3 font-display font-extrabold text-[#EEECE6] ${
                isAr
                  ? 'text-3xl sm:text-5xl'
                  : 'text-4xl sm:text-6xl leading-[0.94] tracking-[-0.015em] uppercase'
              }`}
            >
              {content.headline}
            </h2>
          </div>

          <a
            href={buildWhatsAppUrl(locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-flagship w-fit h-13 rounded-full bg-[#EEECE6] px-7 text-sm font-bold text-[#090B0E] hover:bg-[#345DDF] hover:text-white"
          >
            <span>{content.cta}</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Connected Architectural Journey Rail */}
        <ol className="relative mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {/* Connecting horizontal line on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 inset-x-0 h-px bg-gradient-to-r from-[#345DDF] via-white/25 to-[#345DDF]/40"
          />

          {content.steps.map((step, idx) => (
            <li
              key={step.num}
              className="relative flex flex-col lg:pe-8"
            >
              <div className="flex items-center gap-3">
                <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#5B82FF]/50 bg-[#0D1320] font-mono text-sm font-bold text-[#EEECE6] shadow-[0_0_24px_rgba(52,93,223,0.3)]">
                  {step.num}
                </span>
                <span className="h-px flex-1 bg-white/14 lg:hidden" />
              </div>

              <div className="mt-6 border-s border-white/14 ps-5 lg:border-s-0 lg:ps-0">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#5B82FF]">
                  {isAr ? `المرحلة 0${idx + 1}` : `PHASE 0${idx + 1}`}
                </span>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-[#EEECE6]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#EEECE6]/76">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
