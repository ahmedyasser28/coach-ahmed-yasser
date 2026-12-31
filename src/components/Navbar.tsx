import { useEffect, useState } from 'react';
import { Menu, Volume2, VolumeX, X, ArrowUpRight, ArrowUpLeft } from 'lucide-react';
import { AyLogo } from '@/components/brand/AyLogo';
import { buildWhatsAppUrl, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';

interface NavbarProps {
  locale: Locale;
  content: SiteContent['nav'];
  onToggleLocale: () => void;
  audioOn: boolean;
  onToggleAudio: () => void;
}

export function Navbar({
  locale,
  content,
  onToggleLocale,
  audioOn,
  onToggleAudio,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const navItems = [
    { href: '#coaching', label: content.coaching },
    { href: '#transformations', label: content.transformations },
    { href: '#about', label: content.about },
    { href: '#faq', label: content.faq },
  ];

  const whatsappUrl = buildWhatsAppUrl(locale);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#090B0E]/94 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#090B0E]/80 via-[#090B0E]/30 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
        <a
          href="#top"
          className="inline-flex items-center shrink-0"
          aria-label={locale === 'ar' ? 'كوتش أحمد ياسر - الرئيسية' : 'Coach Ahmed Yasser - Home'}
        >
          <AyLogo size="sm" />
        </a>

        {/* Desktop navigation — fixed chrome height, no wrapping */}
        <nav
          aria-label={locale === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden lg:flex items-center gap-9"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-[#EEECE6]/80 hover:text-white transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleAudio}
            aria-label={audioOn ? content.soundOn : content.soundOff}
            aria-pressed={audioOn}
            className={`inline-flex h-10 w-10 items-center justify-center border transition-colors cursor-pointer ${
              audioOn
                ? 'border-[#345DDF] text-white bg-[#345DDF]/20'
                : 'border-white/15 text-[#9CA5B0] hover:text-white hover:border-white/35'
            }`}
          >
            {audioOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={content.langSwitchLabel}
            className="inline-flex h-10 items-center justify-center border border-white/20 px-4 text-xs font-semibold text-[#EEECE6] hover:border-white hover:bg-white/5 transition-colors cursor-pointer whitespace-nowrap"
          >
            {content.langSwitchText}
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 bg-[#F2EFE9] px-5 text-xs font-bold text-[#090B0E] hover:bg-[#345DDF] hover:text-white transition-colors whitespace-nowrap"
          >
            <span>{content.cta}</span>
            <ArrowIcon className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={content.langSwitchLabel}
            className="inline-flex h-9 items-center justify-center border border-white/20 px-3 text-xs font-semibold text-[#EEECE6] cursor-pointer"
          >
            {content.langSwitchText}
          </button>

          <button
            type="button"
            onClick={onToggleAudio}
            aria-label={audioOn ? content.soundOn : content.soundOff}
            aria-pressed={audioOn}
            className={`inline-flex h-9 w-9 items-center justify-center border cursor-pointer ${
              audioOn
                ? 'border-[#345DDF] text-white bg-[#345DDF]/20'
                : 'border-white/20 text-[#9CA5B0]'
            }`}
          >
            {audioOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? content.closeMenu : content.openMenu}
            className="inline-flex h-9 w-9 items-center justify-center border border-white/20 text-[#EEECE6] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-white/10 bg-[#090B0E] px-5 py-6"
        >
          <nav
            aria-label={locale === 'ar' ? 'قائمة الموبايل' : 'Mobile navigation'}
            className="flex flex-col divide-y divide-white/10"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-4 text-lg font-medium text-[#EEECE6]/90 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-6 flex h-12 w-full items-center justify-center gap-2 bg-[#F2EFE9] px-6 text-sm font-bold text-[#090B0E] hover:bg-[#345DDF] hover:text-white"
          >
            <span>{content.cta}</span>
            <ArrowIcon className="h-4 w-4" />
          </a>
        </div>
      )}
    </header>
  );
}
