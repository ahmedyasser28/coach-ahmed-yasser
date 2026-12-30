import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';

interface ProcessTimelineProps {
  locale: Locale;
  content: SiteContent['process'];
}

export function ProcessTimeline({ locale, content }: ProcessTimelineProps) {
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;
  const whatsappUrl = buildWhatsAppUrl(locale);

  return (
    <section
      id="process"
      className="relative border-t border-white/10 bg-[#090B0E] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl reveal-up">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-[#345DDF]" aria-hidden="true" />
            <p className="tracking-eyebrow text-xs font-semibold tracking-[0.24em] text-[#929BA5] uppercase">
              {content.eyebrow}
            </p>
          </div>
          <h2 className="font-display text-[clamp(2.4rem,5.2vw,4.5rem)] font-extrabold leading-[0.96] text-[#EEECE6] uppercase">
            {content.headline}
          </h2>
        </div>

        {/* Connected Editorial Journey */}
        <div className="relative mt-16">
          {/* Desktop horizontal connector hairline */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-x-0 top-5 h-px bg-white/12"
          />

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {content.steps.map((step) => (
              <article key={step.num} className="relative reveal-up">
                <div className="relative z-10 inline-flex h-10 w-10 items-center justify-center border border-[#345DDF]/70 bg-[#090B0E] font-display text-sm font-bold text-[#4F77F5]">
                  {step.num}
                </div>
                <h3 className="mt-6 font-display text-2xl font-extrabold text-[#EEECE6] uppercase sm:text-3xl">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#929BA5] sm:text-base">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-14 reveal-up">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 bg-[#345DDF] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#446cf0]"
          >
            <span>{content.cta}</span>
            <ArrowIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
