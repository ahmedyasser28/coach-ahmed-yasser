import { useEffect, useState } from 'react';
import { Menu, Volume2, VolumeX, X, ArrowUpRight } from 'lucide-react';
import { AyLogo } from '@/components/brand/AyLogo';
import { buildWhatsAppUrl, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';
import { audioEngine } from '@/lib/audio';

interface NavbarProps {
  locale: Locale;
  content: SiteContent['nav'];
  onToggleLocale: () => void;
}

export function Navbar({ locale, content, onToggleLocale }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [audioOn, setAudioOn] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleToggleAudio = async () => {
    const active = await audioEngine.toggle();
    setAudioOn(active);
  };

  const links = [
    { href: '#coaching', label: content.coaching },
    { href: '#transformations', label: content.transformations },
    { href: '#about', label: content.about },
    { href: '#faq', label: content.faq },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#090B0E]/88 backdrop-blur-xl border-b border-white/10 py-3'
          : 'bg-gradient-to-b from-[#090B0E]/80 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B82FF] rounded-sm"
          aria-label="Coach Ahmed Yasser Home"
        >
          <AyLogo size="sm" />
        </a>

        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-9 text-[13px] font-medium text-[#EEECE6]/78"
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

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={handleToggleAudio}
            aria-label={audioOn ? content.soundOn : content.soundOff}
            title={audioOn ? content.soundOn : content.soundOff}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/14 bg-white/[0.04] text-[#EEECE6]/80 transition-colors hover:border-white/30 hover:text-white"
          >
            {audioOn ? <Volume2 className="h-4 w-4 text-[#5B82FF]" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={content.langSwitchLabel}
            className="inline-flex h-9 items-center justify-center rounded-full border border-white/16 bg-white/[0.05] px-3.5 text-xs font-semibold tracking-wider text-[#EEECE6] transition-colors hover:border-[#5B82FF]/60 hover:bg-white/[0.1]"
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
                className="font-display text-xl font-bold text-[#EEECE6] py-1.5 border-b border-white/8"
              >
                {item.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-3 btn-flagship h-12 rounded-full bg-[#345DDF] px-6 text-sm font-semibold text-white"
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
