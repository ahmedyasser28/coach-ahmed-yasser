import { useEffect, useState } from 'react';
import { ArrowUpRight, BookOpen, Menu, Pause, Play, RotateCcw, X } from 'lucide-react';
import { AyLogo } from '@/components/brand/AyLogo';
import { buildWhatsAppUrl, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';
import { quranAudio, QURAN_PASSAGE, type QuranState } from '@/lib/audio';

interface NavbarProps {
  locale: Locale;
  content: SiteContent['nav'];
  onToggleLocale: () => void;
}

export function Navbar({ locale, content, onToggleLocale }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [quranOpen, setQuranOpen] = useState(false);
  const [quranState, setQuranState] = useState<QuranState>(() => quranAudio.getState());
  const isAr = locale === 'ar';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    return quranAudio.subscribe(setQuranState);
  }, []);

  const isPlaying = quranState.status === 'playing';
  const isEnded = quranState.status === 'ended';

  const quranLabel = isAr ? 'استمع للقرآن' : 'Listen to Quran';

  const handleQuranPrimaryClick = async () => {
    if (isEnded) {
      await quranAudio.replay();
    } else {
      await quranAudio.toggle();
    }
    setQuranOpen(true);
  };

  const links = [
    { href: '#coaching', label: content.coaching },
    { href: '#transformations', label: content.transformations },
    { href: '#about', label: content.about },
    { href: '#discipline', label: isAr ? 'التمرين' : 'Training' },
    { href: '#faq', label: content.faq },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#090B0E]/90 backdrop-blur-xl border-b border-white/10 py-3'
          : 'bg-gradient-to-b from-[#090B0E]/75 to-transparent py-4 sm:py-5'
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B82FF] rounded-sm"
          aria-label="Coach Ahmed Yasser Home"
        >
          <AyLogo size="sm" />
        </a>

        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-8 text-[13px] font-medium text-[#EEECE6]/82"
        >
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 transition-colors hover:text-[#EEECE6] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-[#5B82FF] after:transition-transform after:duration-300 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="relative flex items-center gap-2 sm:gap-2.5">
          {/* Respectful Quran Recitation Control — Sheikh Yasser Al-Dosari (Surah An-Najm 39–41) */}
          <button
            type="button"
            onClick={handleQuranPrimaryClick}
            aria-label={quranLabel}
            aria-pressed={isPlaying}
            className={`inline-flex h-9 items-center gap-2 rounded-full border px-2.5 sm:px-3.5 text-xs font-medium transition-colors ${
              isPlaying
                ? 'border-[#5B82FF]/65 bg-[#345DDF]/20 text-[#EEECE6]'
                : 'border-white/16 bg-white/[0.04] text-[#EEECE6]/85 hover:border-white/35 hover:text-white'
            }`}
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5 text-[#7EA3FF]" />
            ) : isEnded ? (
              <RotateCcw className="h-3.5 w-3.5 text-[#7EA3FF]" />
            ) : (
              <BookOpen className="h-3.5 w-3.5 text-[#7EA3FF]" />
            )}
            <span className="hidden md:inline">{quranLabel}</span>
          </button>

          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={content.langSwitchLabel}
            className="inline-flex h-9 items-center justify-center rounded-full border border-white/16 bg-white/[0.05] px-3 sm:px-3.5 text-xs font-semibold tracking-wider text-[#EEECE6] transition-colors hover:border-[#5B82FF]/60 hover:bg-white/[0.1]"
          >
            {content.langSwitchText}
          </button>

          <a
            href={buildWhatsAppUrl(locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex btn-flagship h-9 items-center rounded-full bg-[#EEECE6] px-4 text-xs font-semibold text-[#090B0E] hover:bg-[#345DDF] hover:text-white"
          >
            <span>{content.cta}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? content.closeMenu : content.openMenu}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-white/16 bg-white/[0.05] text-[#EEECE6]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          {/* Subtle Respectful Quran Passage Info Card (opens on click, dismissible) */}
          {quranOpen && (
            <div
              role="region"
              aria-label={quranLabel}
              className="absolute top-12 end-0 w-[300px] sm:w-[330px] rounded-2xl border border-white/14 bg-[#0D121B]/96 p-4 text-[#EEECE6] shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-2xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold text-[#7EA3FF]">
                    {QURAN_PASSAGE.surah[locale]}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#EEECE6]/85">
                    {QURAN_PASSAGE.reciter[locale]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setQuranOpen(false)}
                  aria-label={isAr ? 'إغلاق' : 'Close'}
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#929BA5] hover:bg-white/10 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <div
                dir="rtl"
                lang="ar"
                className="mt-3 space-y-1.5 rounded-xl border border-white/8 bg-white/[0.03] p-3 text-center text-[13.5px] leading-relaxed text-[#EEECE6]/92"
              >
                {QURAN_PASSAGE.versesAr.map((v) => (
                  <p key={v}>{v}</p>
                ))}
              </div>

              <div className="mt-3 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => (isEnded ? quranAudio.replay() : quranAudio.toggle())}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#345DDF] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#5B82FF] transition-colors"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span>{isAr ? 'إيقاف مؤقت' : 'Pause'}</span>
                    </>
                  ) : isEnded ? (
                    <>
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>{isAr ? 'إعادة الاستماع' : 'Replay'}</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>{isAr ? 'استماع' : 'Play'}</span>
                    </>
                  )}
                </button>

                {quranState.duration > 0 && (
                  <span className="font-mono text-[11px] text-[#929BA5]" dir="ltr">
                    {Math.floor(quranState.currentTime)}s / {Math.floor(quranState.duration)}s
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Full-Width Editorial Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#090B0E]/98 backdrop-blur-2xl px-6 py-6">
          <nav className="flex flex-col gap-4">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-2xl font-bold tracking-wide text-[#EEECE6] py-1.5 border-b border-white/8"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={async () => {
                setMobileOpen(false);
                await handleQuranPrimaryClick();
              }}
              className="mt-1 inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/18 bg-white/[0.05] px-5 text-sm font-medium text-[#EEECE6]"
            >
              <BookOpen className="h-4 w-4 text-[#7EA3FF]" />
              <span>{quranLabel}</span>
            </button>
            <a
              href={buildWhatsAppUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="btn-flagship h-12 rounded-full bg-[#345DDF] px-6 text-sm font-semibold text-white"
            >
              <span>{content.cta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
