import { useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, Check, Dumbbell, MessageSquare, Utensils } from 'lucide-react';
import { buildWhatsAppUrl, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';
import { audioEngine } from '@/lib/audio';

type TabKey = 'training' | 'nutrition' | 'checkin';

interface CoachingExperienceProps {
  locale: Locale;
  content: SiteContent['experience'];
}

export function CoachingExperience({ locale, content }: CoachingExperienceProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('training');
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;
  const whatsappUrl = buildWhatsAppUrl(locale);

  const tabs: Array<{ key: TabKey; label: string; icon: typeof Dumbbell }> = [
    { key: 'training', label: content.tabs.training.label, icon: Dumbbell },
    { key: 'nutrition', label: content.tabs.nutrition.label, icon: Utensils },
    { key: 'checkin', label: content.tabs.checkin.label, icon: MessageSquare },
  ];

  const handleTabChange = (key: TabKey) => {
    setActiveTab(key);
    audioEngine.playTick();
  };

  return (
    <section
      id="coaching"
      className="relative bg-[#090B0E] py-24 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Dramatic Editorial Section Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-white/12 pb-14 lg:grid-cols-12 lg:items-end reveal-up">
          <div className="lg:col-span-8">
            <div className="mb-5 flex items-center gap-4">
              <span className="h-[2px] w-10 bg-[#345DDF]" aria-hidden="true" />
              <p className="tracking-eyebrow text-xs font-semibold tracking-[0.26em] text-[#929BA5] uppercase">
                {content.eyebrow}
              </p>
            </div>
            <h2 className="font-display text-[clamp(2.6rem,6vw,5.4rem)] font-extrabold leading-[0.92] text-[#EEECE6] uppercase">
              {content.headline}
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-base leading-relaxed text-[#929BA5] sm:text-lg">
              {content.intro}
            </p>
          </div>
        </div>

        {/* Asymmetric Editorial Composition: Interactive Workflow + Atmospheric Portrait */}
        <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Interactive Remote Coaching Workflow */}
          <div className="lg:col-span-7 reveal-up">
            <div
              role="tablist"
              aria-label={content.eyebrow}
              className="flex flex-wrap gap-x-8 border-b border-white/12"
            >
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isSelected = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    id={`tab-${tab.key}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${tab.key}`}
                    onClick={() => handleTabChange(tab.key)}
                    className={`relative inline-flex items-center gap-2.5 pb-4 pt-2 text-sm font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'text-[#EEECE6]'
                        : 'text-[#929BA5] hover:text-[#EEECE6]'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{tab.label}</span>
                    {isSelected && (
                      <span
                        className="absolute inset-x-0 -bottom-px h-[2px] bg-[#345DDF]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div
              id={`panel-${activeTab}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeTab}`}
              className="pt-10"
            >
              {activeTab === 'training' && (
                <div>
                  <h3 className="font-display text-3xl font-extrabold text-[#EEECE6] sm:text-4xl uppercase">
                    {content.tabs.training.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#929BA5]">
                    {content.tabs.training.description}
                  </p>
                  <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
                    {content.tabs.training.rows.map((row) => (
                      <div
                        key={row.label}
                        className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-center"
                      >
                        <div className="sm:col-span-4 text-base font-semibold text-[#EEECE6]">
                          {row.label}
                        </div>
                        <div className="sm:col-span-5 text-sm text-[#929BA5]">
                          {row.detail}
                        </div>
                        <div className="sm:col-span-3 sm:text-end">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F77F5]">
                            <Check className="h-3.5 w-3.5" />
                            {row.note}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'nutrition' && (
                <div>
                  <h3 className="font-display text-3xl font-extrabold text-[#EEECE6] sm:text-4xl uppercase">
                    {content.tabs.nutrition.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#929BA5]">
                    {content.tabs.nutrition.description}
                  </p>
                  <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
                    {content.tabs.nutrition.rows.map((row) => (
                      <div
                        key={row.label}
                        className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-center"
                      >
                        <div className="sm:col-span-4 text-base font-semibold text-[#EEECE6]">
                          {row.label}
                        </div>
                        <div className="sm:col-span-5 text-sm text-[#929BA5]">
                          {row.detail}
                        </div>
                        <div className="sm:col-span-3 sm:text-end">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F77F5]">
                            <Check className="h-3.5 w-3.5" />
                            {row.note}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'checkin' && (
                <div>
                  <h3 className="font-display text-3xl font-extrabold text-[#EEECE6] sm:text-4xl uppercase">
                    {content.tabs.checkin.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#929BA5]">
                    {content.tabs.checkin.description}
                  </p>
                  <div className="mt-10 space-y-6 border-t border-white/10 pt-8">
                    {content.tabs.checkin.messages.map((msg) => (
                      <div
                        key={msg.label}
                        className={`border-s-2 ps-6 ${
                          msg.role === 'coach'
                            ? 'border-[#345DDF]'
                            : 'border-white/25'
                        }`}
                      >
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F77F5]">
                          {msg.label}
                        </p>
                        <p className="mt-2 text-base leading-relaxed text-[#EEECE6]/92">
                          {msg.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <p className="mt-8 text-xs leading-relaxed text-[#929BA5]/85">
                {content.illustrativeNote}
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 inline-flex h-13 items-center gap-3 bg-[#345DDF] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#446cf0]"
              >
                <span>{content.cta}</span>
                <ArrowIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Sharp Editorial Photo — Clean frameless integration */}
          <div className="lg:col-span-5 reveal-up">
            <div className="relative overflow-hidden bg-[#0F141B]">
              <img
                src="/images/coach/coach-brick-stance.webp"
                alt={locale === 'ar' ? 'كوتش أحمد ياسر داخل الجيم' : 'Coach Ahmed Yasser in training environment'}
                width={1300}
                height={1765}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090B0E] to-transparent"
              />
            </div>
          </div>
        </div>

        {/* 8 Coaching Pillars — Clean 2-column architectural index (NO boxy card grid) */}
        <div className="mt-24 border-t border-white/12 pt-14 reveal-up">
          <p className="mb-10 tracking-eyebrow text-xs font-semibold tracking-[0.24em] text-[#929BA5] uppercase">
            {content.pillarsTitle}
          </p>
          <div className="grid grid-cols-1 gap-x-16 md:grid-cols-2">
            {content.pillars.map((pillar) => (
              <div
                key={pillar.num}
                className="group grid grid-cols-12 gap-4 border-t border-white/10 py-6 transition-colors hover:border-[#345DDF]/70"
              >
                <span className="col-span-2 font-display text-lg font-bold text-[#4F77F5]">
                  {pillar.num}
                </span>
                <div className="col-span-10">
                  <h3 className="text-lg font-semibold text-[#EEECE6]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#929BA5]">
                    {pillar.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
