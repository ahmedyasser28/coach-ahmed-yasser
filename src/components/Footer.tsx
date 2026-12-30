import { Instagram, MessageCircle } from 'lucide-react';
import { AyLogo } from '@/components/brand/AyLogo';
import { buildWhatsAppUrl, SITE_CONFIG, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';

interface FooterProps {
  locale: Locale;
  content: SiteContent['footer'];
  nav: SiteContent['nav'];
  onSetLocale: (next: Locale) => void;
}

export function Footer({ locale, content, nav, onSetLocale }: FooterProps) {
  const whatsappUrl = buildWhatsAppUrl(locale);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#07090C] pt-16 pb-28 sm:pb-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <AyLogo size="md" sublabel={content.sublabel} />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#929BA5]">
              {content.tagline}
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#EEECE6]/80 tracking-eyebrow">
              {content.navigationTitle}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#929BA5]">
              <li>
                <a href="#about" className="hover:text-[#EEECE6] transition-colors">
                  {nav.about}
                </a>
              </li>
              <li>
                <a href="#coaching" className="hover:text-[#EEECE6] transition-colors">
                  {nav.coaching}
                </a>
              </li>
              <li>
                <a
                  href="#transformations"
                  className="hover:text-[#EEECE6] transition-colors"
                >
                  {nav.transformations}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#EEECE6] transition-colors">
                  {nav.faq}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#EEECE6]/80 tracking-eyebrow">
              {content.contactTitle}
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#929BA5]">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#EEECE6] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#4F77F5]" />
                  <span>{content.directWhatsapp}:</span>
                  <span dir="ltr" className="text-[#EEECE6]/90">
                    {SITE_CONFIG.whatsapp.internationalDisplay}
                  </span>
                </a>
              </li>
              {SITE_CONFIG.social.instagram && (
                <li>
                  <a
                    href={SITE_CONFIG.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-[#EEECE6] transition-colors"
                  >
                    <Instagram className="h-4 w-4 text-[#929BA5]" />
                    <span>{content.instagramLabel}:</span>
                    <span dir="ltr" className="text-[#EEECE6]/90">
                      {SITE_CONFIG.social.instagramHandle}
                    </span>
                  </a>
                </li>
              )}
            </ul>

            <div className="mt-6 inline-flex border border-white/15">
              <button
                type="button"
                onClick={() => onSetLocale('en')}
                className={`px-3.5 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                  locale === 'en'
                    ? 'bg-[#345DDF] text-white'
                    : 'text-[#929BA5] hover:text-[#EEECE6]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onSetLocale('ar')}
                className={`px-3.5 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                  locale === 'ar'
                    ? 'bg-[#345DDF] text-white'
                    : 'text-[#929BA5] hover:text-[#EEECE6]'
                }`}
              >
                العربية
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#929BA5]/80">
          <p>
            © {year} {content.rights}
          </p>
          <p dir="ltr" className="tracking-wider uppercase text-[11px]">
            BUILT. NOT GIVEN.
          </p>
        </div>
      </div>
    </footer>
  );
}
