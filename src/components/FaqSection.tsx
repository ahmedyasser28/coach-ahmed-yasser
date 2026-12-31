import { useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, Minus, Plus } from 'lucide-react';
import { buildWhatsAppUrl, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';
import { audioEngine } from '@/lib/audio';

interface FaqSectionProps {
  locale: Locale;
  content: SiteContent['faq'];
}

/**
 * Warm Stone Chapter (#E6E1D7):
 * Clean, high-contrast editorial FAQ accordion without decorative clutter.
 */
export function FaqSection({ locale, content }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;
  const whatsappUrl = buildWhatsAppUrl(locale);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
    audioEngine.playTick();
  };

  return (
    <section
      id="faq"
      className="relative bg-[#E6E1D7] text-[#0D1117] py-24 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 reveal-up">
            <div className="mb-5 flex items-center gap-4">
              <span className="h-[2px] w-10 bg-[#345DDF]" aria-hidden="true" />
              <p className="tracking-eyebrow text-xs font-semibold tracking-[0.24em] text-[#525B66] uppercase">
                {content.eyebrow}
              </p>
            </div>
            <h2 className="font-display text-[clamp(2.1rem,4.4vw,3.8rem)] font-extrabold leading-[1.04] text-[#0D1117]">
              {content.headline}
            </h2>
            <p className="mt-8 text-sm text-[#525B66]">{content.bottomNote}</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex h-12 items-center gap-2.5 bg-[#090B0E] px-6 text-sm font-bold text-[#F2EFE9] transition-colors hover:bg-[#345DDF] hover:text-white"
            >
              <span>{content.bottomCta}</span>
              <ArrowIcon className="h-4 w-4" />
            </a>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#0D1117]/15 border-y border-[#0D1117]/15 reveal-up">
            {content.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${idx}`}
                    className="flex w-full items-center justify-between gap-4 py-6 text-start cursor-pointer group"
                  >
                    <span className="text-base font-semibold text-[#0D1117] group-hover:text-[#345DDF] sm:text-lg transition-colors">
                      {item.q}
                    </span>
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center border transition-colors ${
                        isOpen
                          ? 'border-[#345DDF] bg-[#345DDF] text-white'
                          : 'border-[#0D1117]/25 text-[#525B66] group-hover:border-[#0D1117]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div
                      id={`faq-answer-${idx}`}
                      className="pb-6 pe-10 text-sm leading-relaxed text-[#525B66] sm:text-base"
                    >
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
