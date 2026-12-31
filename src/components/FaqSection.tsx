import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { buildWhatsAppUrl, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';

interface FaqSectionProps {
  locale: Locale;
  content: SiteContent['faq'];
}

/**
 * Chapter 07 — Questions & Clarity (Clean Editorial Bone White Surface)
 */
export function FaqSection({ locale, content }: FaqSectionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const isAr = locale === 'ar';

  return (
    <section
      id="faq"
      className="relative bg-[#EEECE6] text-[#0C0F14] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Sticky Editorial Header */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-editorial text-[#345DDF]">
              {content.eyebrow}
            </p>
            <h2
              className={`mt-3 font-display font-extrabold text-[#0C0F14] ${
                isAr
                  ? 'text-3xl sm:text-5xl'
                  : 'text-4xl sm:text-6xl leading-[0.94] tracking-[-0.015em] uppercase'
              }`}
            >
              {content.headline}
            </h2>

            <div className="mt-8 rounded-2xl border border-[#0C0F14]/14 bg-[#E3DFD6]/70 p-6">
              <p className="text-sm font-medium text-[#0C0F14]/80">
                {content.bottomNote}
              </p>
              <a
                href={buildWhatsAppUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#345DDF] hover:underline"
              >
                <span>{content.bottomCta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Accessible Accordion */}
          <div className="lg:col-span-7 divide-y divide-[#0C0F14]/14 border-y border-[#0C0F14]/14">
            {content.items.map((item, idx) => {
              const isOpen = openIdx === idx;
              const panelId = `faq-panel-${idx}`;
              const btnId = `faq-btn-${idx}`;
              return (
                <div key={item.q} className="py-5 sm:py-6">
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 text-start"
                    >
                      <span className="font-display text-lg sm:text-xl font-bold text-[#0C0F14]">
                        {item.q}
                      </span>
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isOpen
                            ? 'border-[#345DDF] bg-[#345DDF] text-white'
                            : 'border-[#0C0F14]/20 text-[#0C0F14]'
                        }`}
                      >
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    hidden={!isOpen}
                    className="mt-4 pe-8 text-[15px] sm:text-base leading-relaxed text-[#0C0F14]/76"
                  >
                    {item.a}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
