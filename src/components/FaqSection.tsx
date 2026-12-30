import { useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, Minus, Plus } from 'lucide-react';
import { buildWhatsAppUrl, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';
import { audioEngine } from '@/lib/audio';

interface FaqSectionProps {
  locale: Locale;
  content: SiteContent['faq'];
}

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
      className="relative border-t border-white/10 bg-[#0B0E13] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 reveal-up">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#345DDF]" aria-hidden="true" />
              <p className="tracking-eyebrow text-xs font-semibold tracking-[0.24em] text-[#929BA5] uppercase">
                {content.eyebrow}
              </p>
            </div>
            <h2 className="font-display text-[clamp(2.3rem,4.8vw,4rem)] font-extrabold leading-[0.98] text-[#EEECE6] uppercase">
              {content.headline}
            </h2>
            <p className="mt-8 text-sm text-[#929BA5]">{content.bottomNote}</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex h-11 items-center gap-2 border border-white/20 px-5 text-sm font-semibold text-[#EEECE6] transition-colors hover:border-[#345DDF] hover:bg-[#345DDF]"
            >
              <span>{content.bottomCta}</span>
              <ArrowIcon className="h-4 w-4" />
            </a>
          </div>

          <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10 reveal-up">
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
                    <span className="text-base font-semibold text-[#EEECE6] group-hover:text-white sm:text-lg">
                      {item.q}
                    </span>
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center border transition-colors ${
                        isOpen
                          ? 'border-[#345DDF] bg-[#345DDF]/15 text-[#4F77F5]'
                          : 'border-white/15 text-[#929BA5] group-hover:border-white/35'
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
                      className="pb-6 pe-10 text-sm leading-relaxed text-[#929BA5] sm:text-base"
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
