import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';

interface ProcessTimelineProps {
  locale: Locale;
  content: SiteContent['process'];
}

/**
 * Crisp Bone-White Chapter (#F2EFE9):
 * Connected horizontal/vertical coaching journey with zero boxed cards.
 */
export function ProcessTimeline({ locale, content }: ProcessTimelineProps) {
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;
  const whatsappUrl = buildWhatsAppUrl(locale);

  return (
    <section
      id="process"
      className="relative bg-[#F2EFE9] text-[#0D1117] py-24 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-8 border-b border-[#0D1117]/12 pb-14 lg:grid-cols-12 lg:items-end reveal-up">
          <div className="lg:col-span-8">
            <div className="mb-5 flex items-center gap-4">
              <span className="h-[2px] w-10 bg-[#345DDF]" aria-hidden="true" />
              <p className="tracking-eyebrow text-xs font-semibold tracking-[0.24em] text-[#525B66] uppercase">
                {content.eyebrow}
              </p>
            </div>
            <h2 className="font-display text-[clamp(2.2rem,4.8vw,4.2rem)] font-extrabold leading-[1.02] text-[#0D1117]">
              {content.headline}
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-end">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 items-center gap-3 bg-[#090B0E] px-7 text-sm font-bold text-[#F2EFE9] transition-colors hover:bg-[#345DDF] hover:text-white"
            >
              <span>{content.cta}</span>
              <ArrowIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Connected Step Rail */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {content.steps.map((step) => (
            <article
              key={step.num}
              className="relative border-t-2 border-[#0D1117]/15 pt-7 transition-colors hover:border-[#345DDF] reveal-up"
            >
              <span className="tabular-num font-display text-2xl font-extrabold text-[#345DDF]">
                {step.num}
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold text-[#0D1117] sm:text-3xl">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#525B66] sm:text-base">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
